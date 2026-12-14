#!/usr/bin/env node
// Saves images of some of a presentation's slides, to check how they look.
import { existsSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const HELP = `Usage: node render-slides.mjs [options]

Run this from a presentation's directory.

Options:
  -s, --slides <list>    Slides to render, such as 3 or 1,4-6. Defaults to all of them
  -a, --all-builds       Render every build, rather than only the ones that would be exported
  --sheet                Also save sheet.png, with every image on one page
  -o, --output <path>    Directory to save to. Defaults to slide-images
  -h, --help             Show this message`;

const { values } = parseArgs({
  options: {
    "all-builds": { type: "boolean", short: "a" },
    help: { type: "boolean", short: "h" },
    output: { type: "string", short: "o", default: "slide-images" },
    sheet: { type: "boolean" },
    slides: { type: "string", short: "s" },
  },
});

const root = process.cwd();
const projectRequire = createRequire(path.join(root, "package.json"));

async function importFromProject(name) {
  try {
    const module = await import(pathToFileURL(projectRequire.resolve(name)).href);
    // Node.js can't always find the names of what a CommonJS module exports
    return { ...module.default, ...module };
  } catch (cause) {
    throw new Error(`Could not load "${name}". Run this from a presentation's directory.`, { cause });
  }
}

/** Converts a list like "1,4-6" to slide numbers. */
function getSlideNumbers(list, slideCount) {
  if (list === undefined) {
    return Array.from({ length: slideCount }, (_, index) => index + 1);
  }
  const numbers = list.split(",").flatMap((part) => {
    const match = /^\s*(\d+)(?:-(\d+))?\s*$/.exec(part);
    if (match === null) {
      throw new Error(`"${part}" isn't a slide number or range.`);
    }
    const start = Number(match[1]);
    const end = Number(match[2] ?? start);
    if (start < 1 || end < start || end > slideCount) {
      throw new Error(`"${part}" is out of range. The presentation has ${slideCount} slides.`);
    }
    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  });
  return [...new Set(numbers)].sort((a, b) => a - b);
}

/** Removes images from earlier runs, so that they aren't mistaken for new ones. */
async function removeOldImages(directory) {
  const oldImages = (await readdir(directory)).filter((name) =>
    /^(slide-\d+-build-\d+|sheet)\.png$/.test(name),
  );
  await Promise.all(oldImages.map((name) => rm(path.join(directory, name))));
}

/** Saves one image with every slide on it, labeled by filename. */
async function saveSheet(directory, filenames, { width, height }) {
  const { Canvas, loadImage } = await importFromProject("skia-canvas");
  const columns = Math.min(3, filenames.length);
  const cellWidth = 640;
  const cellHeight = Math.round((cellWidth * height) / width);
  const gap = 16;
  const labelHeight = 28;
  const rows = Math.ceil(filenames.length / columns);
  const canvas = new Canvas(
    columns * (cellWidth + gap) + gap,
    rows * (cellHeight + labelHeight + gap) + gap,
  );
  const context = canvas.getContext("2d");
  context.fillStyle = "#777";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#fff";
  context.font = "18px sans-serif";

  for (const [index, filename] of filenames.entries()) {
    const x = gap + (index % columns) * (cellWidth + gap);
    const y = gap + Math.floor(index / columns) * (cellHeight + labelHeight + gap);
    context.fillText(path.parse(filename).name, x, y + 18);
    const image = await loadImage(path.join(directory, filename));
    context.drawImage(image, x, y + labelHeight, cellWidth, cellHeight);
  }
  await canvas.toFile(path.join(directory, "sheet.png"));
}

async function main() {
  if (values.help) {
    console.log(HELP);
    return;
  }

  const { createServer } = await importFromProject("vite");
  const { getKeySlideBuildIndices } = await importFromProject("presenter");
  const { ImageRenderer } = await importFromProject("presenter/export");

  const server = await createServer({
    root,
    appType: "custom",
    logLevel: "warn",
    // Include imported images in the code, since there's no server to load them from
    build: { assetsInlineLimit: () => true },
    optimizeDeps: { noDiscovery: true },
    resolve: { dedupe: ["presenter"] },
    server: { middlewareMode: true, watch: null, ws: false },
  });

  try {
    const configPath = ["ts", "mts", "js", "mjs"]
      .map((extension) => `presenter.config.${extension}`)
      .find((file) => existsSync(path.join(root, file)));
    const config = configPath ? (await server.ssrLoadModule(`/${configPath}`)).default : {};
    const presentation = await (config.presentation ??
      (await server.ssrLoadModule("/src/presentation.ts")).presentation);
    if (presentation === undefined) {
      throw new Error("src/presentation.ts needs to export `presentation`.");
    }

    const slideNumbers = getSlideNumbers(values.slides, presentation.slides.length);
    const slides = slideNumbers.map((number) => {
      const slide = presentation.slides[number - 1];
      return values["all-builds"] ? { ...slide, isAllKey: true } : slide;
    });
    const filenames = slides.flatMap((slide, index) =>
      getKeySlideBuildIndices(slide).map((build) => {
        const number = String(slideNumbers[index]).padStart(2, "0");
        return `slide-${number}-build-${String(build).padStart(2, "0")}.png`;
      }),
    );

    const output = path.resolve(root, values.output);
    await mkdir(output, { recursive: true });
    await removeOldImages(output);
    await new ImageRenderer({
      presentation: { ...presentation, slides },
      getFilenameForImage: (index) => filenames[index],
      objectRenderers: config.objectRenderers ?? {},
      resourcePathPrefix: server.config.publicDir || root,
    }).save(output);

    if (values.sheet) {
      await saveSheet(output, filenames, presentation.size);
    }

    console.log(`Saved ${filenames.length} images to ${output}:`);
    [...filenames, ...(values.sheet ? ["sheet.png"] : [])].forEach((filename) =>
      console.log(`  ${filename}`),
    );
  } finally {
    await server.close();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  if (error?.cause instanceof Error) {
    console.error(`Cause: ${error.cause.message}`);
  }
  process.exitCode = 1;
});
