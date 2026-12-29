#!/usr/bin/env node
// Saves images of some of a presentation's slides, to check how they look.
import { existsSync } from "node:fs";
import { mkdir, readdir, realpath, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const HELP = `Usage: node render-slides.mjs [options]

Run this from a presentation's directory.

Options:
  -s, --slides <list>    Slides to render, such as 3 or 1,4-6. Defaults to all of them
  -a, --all-builds       Render every build, rather than only the ones that would be exported
  -f, --frames <number>  Also render this many moments partway through each rendered build's
                         animations, evenly spaced
  --sheet                Also save contact sheets, with up to 12 images on each
  --margin <pixels>      List text closer than this to the left or right edge, or past any edge.
                         Defaults to 150 on a slide that's 3840 wide, and scales with the width
  -o, --output <path>    Directory to save to. Defaults to slide-images
  -h, --help             Show this message`;

const { values } = parseArgs({
  options: {
    "all-builds": { type: "boolean", short: "a" },
    frames: { type: "string", short: "f", default: "0" },
    help: { type: "boolean", short: "h" },
    margin: { type: "string" },
    output: { type: "string", short: "o", default: "slide-images" },
    sheet: { type: "boolean" },
    slides: { type: "string", short: "s" },
  },
});

const IMAGES_PER_SHEET = 12;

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

function getNonNegativeNumber(name, value) {
  const number = Number(value);
  if (value.trim() === "" || !Number.isFinite(number) || number < 0) {
    throw new Error(`--${name} needs to be a number that's 0 or more.`);
  }
  return number;
}

/** Returns when each animation in a build starts, and how long the whole build takes. */
function getSchedule(build) {
  const schedule = [];
  let startTime = 0;
  let duration = 0;
  for (const animation of [build].flat()) {
    if (animation.type === "Pause") {
      startTime += animation.duration;
      continue;
    }
    schedule.push({ animation, startTime });
    if (animation.type === "Animate") {
      const endTime = startTime + animation.delay + animation.duration;
      duration = Math.max(duration, endTime);
      if (animation.block) {
        startTime = endTime;
      }
    }
  }
  return { schedule, duration };
}

/** Returns a build that ends how another build looks partway through. */
function getBuildAtTime({ schedule }, time) {
  return schedule
    .filter(({ startTime }) => startTime <= time)
    .map(({ animation, startTime }) => {
      if (animation.type !== "Animate") {
        return animation;
      }
      const elapsed = time - startTime - animation.delay;
      const progress =
        animation.duration > 0
          ? Math.min(Math.max(elapsed / animation.duration, 0), 1)
          : Number(elapsed >= 0);
      return { ...animation, easing: () => animation.easing(progress) };
    });
}

/** Returns slides that each end at one of the moments to render, along with their filenames. */
function getImages(slide, slideNumber, builds, frameCount) {
  const getSlide = (animations) => ({
    ...slide,
    // Already in its objects, with the right slide number
    background: null,
    foreground: null,
    animations,
    isAllKey: false,
    isStartKey: false,
    isEndKey: true,
  });
  const withoutKeys = slide.animations.map((build) =>
    [build].flat().map((animation) => ({ ...animation, isKey: false })),
  );
  return builds.flatMap((build) => {
    const pad = (number) => String(number).padStart(2, "0");
    const name = `slide-${pad(slideNumber)}-build-${pad(build)}`;
    const previousBuilds = withoutKeys.slice(0, Math.max(build - 1, 0));
    const schedule = getSchedule(withoutKeys[build - 1] ?? []);
    const frames =
      schedule.duration === 0
        ? []
        : Array.from({ length: frameCount }, (_, index) => {
            const time = Math.round((schedule.duration * (index + 1)) / (frameCount + 1));
            return {
              filename: `${name}-at-${String(time).padStart(5, "0")}ms.png`,
              isFrame: true,
              slide: getSlide([...previousBuilds, getBuildAtTime(schedule, time)]),
            };
          });
    return [
      ...frames,
      { filename: `${name}.png`, isFrame: false, slide: getSlide(withoutKeys.slice(0, build)) },
    ];
  });
}

/** Loads the copy of skia-canvas that Presenter.js uses, which was its own before 0.11.0. */
async function importCanvasOfPresenter() {
  const presenterRequire = createRequire(await realpath(projectRequire.resolve("presenter")));
  try {
    const module = await import(pathToFileURL(presenterRequire.resolve("skia-canvas")).href);
    return { ...module.default, ...module };
  } catch {
    return importFromProject("skia-canvas");
  }
}

/**
 * Records where text is drawn, since its size isn't known until then, and when images are saved,
 * since `ImageRenderer` didn't wait for that in early versions.
 */
async function watchCanvas() {
  const { Canvas, CanvasRenderingContext2D } = await importCanvasOfPresenter();
  const textByCanvas = new WeakMap();
  const textByFilename = new Map();
  const saves = [];
  const { fillText } = CanvasRenderingContext2D.prototype;
  const { toFile } = Canvas.prototype;

  CanvasRenderingContext2D.prototype.fillText = function (text, x, y, ...rest) {
    if (this.globalAlpha > 0 && String(text).trim() !== "") {
      const metrics = this.measureText(text);
      const { a, b, c, d, e, f } = this.getTransform();
      const corners = [x - metrics.actualBoundingBoxLeft, x + metrics.actualBoundingBoxRight].flatMap(
        (cornerX) =>
          [y - metrics.actualBoundingBoxAscent, y + metrics.actualBoundingBoxDescent].map(
            (cornerY) => ({ x: a * cornerX + c * cornerY + e, y: b * cornerX + d * cornerY + f }),
          ),
      );
      const xs = corners.map((corner) => corner.x);
      const ys = corners.map((corner) => corner.y);
      const drawn = textByCanvas.get(this.canvas) ?? [];
      drawn.push({
        text: String(text),
        left: Math.min(...xs),
        right: Math.max(...xs),
        top: Math.min(...ys),
        bottom: Math.max(...ys),
      });
      textByCanvas.set(this.canvas, drawn);
    }
    return fillText.call(this, text, x, y, ...rest);
  };
  Canvas.prototype.toFile = function (filename, ...rest) {
    textByFilename.set(path.basename(filename), textByCanvas.get(this) ?? []);
    const save = toFile.call(this, filename, ...rest);
    saves.push(save);
    return save;
  };
  return { textByFilename, waitForSaves: () => Promise.all(saves) };
}

/** Describes text that's past an edge of the slide, or too close to its left or right. */
function getTextProblems(textByFilename, filenames, { width, height }, margin) {
  const imagesByProblem = new Map();
  for (const filename of filenames) {
    for (const { text, left, right, top, bottom } of textByFilename.get(filename) ?? []) {
      const sides = [
        ["left", left, margin],
        ["right", width - right, margin],
        ["top", top, 0],
        ["bottom", height - bottom, 0],
      ]
        .map(([side, distance, minimum]) => ({ side, distance: Math.round(distance), minimum }))
        .filter(({ distance, minimum }) => distance < minimum)
        .map(({ side, distance }) =>
          distance < 0 ? `${-distance}px past the ${side} edge` : `${distance}px from the ${side} edge`,
        );
      if (sides.length > 0) {
        const problem = `"${text}" is ${sides.join(" and ")}`;
        // The same text is usually in several builds of a slide, so only list it once for each slide
        const key = `${filename.slice(0, "slide-00".length)} ${problem}`;
        if (!imagesByProblem.has(key)) {
          imagesByProblem.set(key, { filename, problem });
        }
      }
    }
  }
  return [...imagesByProblem.values()].map(
    ({ filename, problem }) => `${path.parse(filename).name}: ${problem}`,
  );
}

/** Removes images from earlier runs, so that they aren't mistaken for new ones. */
async function removeOldImages(directory) {
  const oldImages = (await readdir(directory)).filter((name) =>
    /^(slide-\d+-build-\d+(-at-\d+ms)?|sheet(-\d+)?)\.png$/.test(name),
  );
  await Promise.all(oldImages.map((name) => rm(path.join(directory, name))));
}

/** Saves contact sheets small enough to read, and returns their filenames. */
async function saveSheets(directory, filenames, size) {
  const sheetCount = Math.ceil(filenames.length / IMAGES_PER_SHEET);
  const sheets = Array.from({ length: sheetCount }, (_, index) => ({
    filename: sheetCount === 1 ? "sheet.png" : `sheet-${String(index + 1).padStart(2, "0")}.png`,
    images: filenames.slice(index * IMAGES_PER_SHEET, (index + 1) * IMAGES_PER_SHEET),
  }));
  for (const { filename, images } of sheets) {
    await saveSheet(directory, filename, images, size);
  }
  return sheets.map(({ filename }) => filename);
}

/** Saves one image with several others on it, labeled by filename. */
async function saveSheet(directory, sheetFilename, filenames, { width, height }) {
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
  await canvas.toFile(path.join(directory, sheetFilename));
}

async function main() {
  if (values.help) {
    console.log(HELP);
    return;
  }

  const frameCount = getNonNegativeNumber("frames", values.frames);
  if (!Number.isInteger(frameCount)) {
    throw new Error("--frames needs to be a whole number.");
  }
  const customMargin =
    values.margin === undefined ? null : getNonNegativeNumber("margin", values.margin);

  const { createServer } = await importFromProject("vite");
  // `getShownSlides` adds what's on every slide, which is new in 0.20.0
  const { getKeySlideBuildIndices, getShownSlides = ({ slides }) => slides } =
    await importFromProject("presenter");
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

    const slides = getShownSlides(presentation);
    const slideNumbers = getSlideNumbers(values.slides, slides.length);
    const images = slideNumbers.flatMap((number) => {
      const slide = slides[number - 1];
      const builds = getKeySlideBuildIndices(
        values["all-builds"] ? { ...slide, isAllKey: true } : slide,
      );
      return getImages(slide, number, builds, frameCount);
    });
    const filenames = images.map(({ filename }) => filename);

    const output = path.resolve(root, values.output);
    await mkdir(output, { recursive: true });
    await removeOldImages(output);
    const { textByFilename, waitForSaves } = await watchCanvas();
    await new ImageRenderer({
      presentation: { ...presentation, slides: images.map(({ slide }) => slide) },
      getFilenameForImage: (index) => filenames[index],
      objectRenderers: config.objectRenderers ?? {},
      resourcePathPrefix: server.config.publicDir || root,
    }).save(output);
    await waitForSaves();

    const sheets = values.sheet ? await saveSheets(output, filenames, presentation.size) : [];

    console.log(`Saved ${filenames.length} images to ${output}:`);
    [...filenames, ...sheets].forEach((filename) => console.log(`  ${filename}`));

    const problems = getTextProblems(
      textByFilename,
      // Text can be on its way in or out partway through a build
      images.filter(({ isFrame }) => !isFrame).map(({ filename }) => filename),
      presentation.size,
      customMargin ?? (150 * presentation.size.width) / 3840,
    );
    if (problems.length > 0) {
      console.log("\nText that may not fit:");
      problems.forEach((problem) => console.log(`  ${problem}`));
    }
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
