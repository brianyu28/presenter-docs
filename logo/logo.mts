/**
 * Draws the Presenter.js logo with Presenter.js. Run `npm run logo` to save the versions that the
 * site uses to `static/img`, and versions to use elsewhere to `logo/images`, which isn't committed.
 */
import { Color, Group, Path, Presentation, Rectangle, Slide, type SlideObject } from "presenter";
import { ImageRenderer } from "presenter/export";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const SITE = path.join(import.meta.dirname, "../static/img");
const IMAGES = path.join(import.meta.dirname, "images");
const SIZE = 1024;

const BLUE = Color("#3481ff");
const DARK_BLUE = Color("#1f4fae");
const LIGHT_BLUE = Color("#6f9bff");
const DARK = Color("#1c1c1c");

/*
 * The logo, which is centered at (0, 0)
 */

const SLIDE = { width: 860, height: 640, cornerRadius: 56 };

/** A right brace that's 120.1 by 374.5. The left one is its mirror image. */
const BRACE =
  "M 0 0 L 0 42 C 10 42 18 43.7 23.6 46.9 C 29.3 50.2 31.7 56.6 30.9 66.3 L 25.8 122.7 C 24.4 136.9 25.8 148.5 29.9 157.3 C 33.9 166 40 172.8 48.3 177.4 C 56.6 182.1 66.3 185.3 77.5 187.3 C 65.6 189.3 55.6 192.6 47.4 197.2 C 39.2 201.8 33.2 208.4 29.4 217.1 C 25.7 225.7 24.4 237.3 25.8 251.8 L 30.9 308.2 C 31.7 317.9 29.3 324.4 23.6 327.6 C 18 330.9 10 332.5 0 332.5 L 0 374.5 C 30.6 374.5 52.1 369.2 64.5 358.6 C 76.8 347.9 81.8 329.7 79.5 304 L 74.5 249.4 C 73.6 239.7 75 232.1 78.8 226.6 C 82.5 221.1 87.9 217.3 95.1 215.1 C 102.3 212.8 110.7 211.7 120.1 211.7 L 120.1 162.8 C 110.8 162.8 102.5 161.7 95.3 159.5 C 88.1 157.2 82.6 153.4 78.8 147.9 C 75.1 142.4 73.6 134.8 74.5 125.2 L 79.5 70.9 C 81.9 44.6 77 26.3 64.5 15.8 C 52.1 5.3 30.6 0 0 0 Z";

/** A filled path, drawn in its own coordinates. `bold` makes it thicker. */
const Shape = (d: string, fillColor: Color, bold = 0) =>
  Path({
    path: d,
    width: 1,
    height: 1,
    viewboxWidth: 1,
    viewboxHeight: 1,
    fillColor,
    strokeColor: fillColor,
    strokeWidth: bold,
  });

/** A slide, as a path, since those are saved to SVG files more simply than rectangles. */
function Tile(fillColor: Color, { width, height, cornerRadius: r }: typeof SLIDE, rotation: number) {
  const [w, h] = [width / 2, height / 2];
  const d = `M ${r - w} ${-h} L ${w - r} ${-h} Q ${w} ${-h} ${w} ${r - h} L ${w} ${h - r} Q ${w} ${h} ${w - r} ${h} L ${r - w} ${h} Q ${-w} ${h} ${-w} ${h - r} L ${-w} ${r - h} Q ${-w} ${-h} ${r - w} ${-h} Z`;
  return Group([Shape(d, fillColor)], { rotation });
}

function Braces(height: number, gap: number, rotation: number, bold = 0) {
  const scale = height / 374.5;
  const brace = Shape(BRACE, Color.WHITE, bold);
  return Group(
    [
      Group([brace], { x: gap / 2, y: -height / 2, scaleX: scale, scaleY: scale }),
      Group([{ ...brace }], { x: -gap / 2, y: -height / 2, scaleX: -scale, scaleY: scale }),
    ],
    { rotation },
  );
}

/** The back slide is dark blue on light backgrounds, and light blue on dark ones. */
const Logo = (backColor: Color, scale: number) =>
  Group([Tile(backColor, SLIDE, 7), Tile(BLUE, SLIDE, -7), Braces(440, 128, -7)], {
    x: SIZE / 2,
    y: SIZE / 2,
    scaleX: scale,
    scaleY: scale,
  });

const Background = (fillColor: Color) => Rectangle({ width: SIZE, height: SIZE, fillColor });

/** The logo for small sizes, with larger, bolder braces. */
const SmallLogo = (backColor: Color, scale: number) => {
  const slide = { width: 940, height: 760, cornerRadius: 90 };
  return Group([Tile(backColor, slide, 8), Tile(BLUE, slide, -5), Braces(580, 150, -5, 14)], {
    x: SIZE / 2,
    y: SIZE / 2,
    scaleX: scale,
    scaleY: scale,
  });
};

/** The smallest favicon is one slide that isn't tilted, since there isn't room for more. */
const Favicon = (size: number) =>
  size > 16
    ? SmallLogo(DARK_BLUE, 1)
    : Group([Tile(BLUE, { width: 1000, height: 860, cornerRadius: 150 }, 0), Braces(620, 150, 0, 14)], {
        x: SIZE / 2,
        y: SIZE / 2,
      });

/** The logo as a macOS app icon, with the margin and rounded corners that those have. */
const AppIcon = (size: number) => [
  Rectangle({ x: 100, y: 100, width: 824, height: 824, cornerRadius: 185, fillColor: DARK }),
  size > 32 ? Logo(LIGHT_BLUE, 0.64) : SmallLogo(LIGHT_BLUE, 0.66),
];

/*
 * Saving
 */

async function save(objects: SlideObject[], file: string, size = SIZE) {
  const isSvg = file.endsWith(".svg");
  await new ImageRenderer({
    presentation: Presentation({
      title: "Presenter.js Logo",
      size: { width: SIZE, height: SIZE },
      backgroundColor: Color.TRANSPARENT,
      slides: [Slide({ objects })],
    }),
    getFilenameForImage: () => path.basename(file),
    imageFormat: isSvg ? "svg" : "png",
    resolution: size / SIZE,
  }).save(path.dirname(file));

  if (isSvg) {
    // Without a `viewBox`, browsers crop the image instead of resizing it
    const svg = await readFile(file, "utf8");
    await writeFile(file, svg.replace("<svg ", `<svg viewBox="0 0 ${SIZE} ${SIZE}" `));
  }
  return file;
}

/** Saves an ICO file, which is a list of PNG images after a header that describes them. */
async function saveFavicon(sizes: number[]) {
  const directory = await mkdtemp(path.join(tmpdir(), "presenter-logo-"));
  const images: Buffer[] = [];
  for (const size of sizes) {
    images.push(await readFile(await save([Favicon(size)], path.join(directory, `${size}.png`), size)));
  }
  await rm(directory, { recursive: true });

  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index], entry);
    header.writeUInt8(sizes[index], entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  await writeFile(path.join(SITE, "favicon.ico"), Buffer.concat([header, ...images]));
}

/** Saves an ICNS file, with a tool that's only on macOS. */
async function saveAppIcon() {
  const directory = await mkdtemp(path.join(tmpdir(), "presenter-logo-"));
  const iconset = path.join(directory, "icon.iconset");
  await mkdir(iconset);
  for (const size of [16, 32, 128, 256, 512]) {
    await save(AppIcon(size), path.join(iconset, `icon_${size}x${size}.png`), size);
    await save(AppIcon(size), path.join(iconset, `icon_${size}x${size}@2x.png`), size * 2);
  }
  execFileSync("iconutil", ["-c", "icns", "-o", path.join(IMAGES, "icon.icns"), iconset]);
  await rm(directory, { recursive: true });
}

const versions: Record<string, SlideObject[]> = {
  // For light and dark backgrounds
  logo: [Logo(DARK_BLUE, 1.06)],
  "logo-dark": [Logo(LIGHT_BLUE, 1.06)],
  // With a background
  "logo-square": [Background(Color.WHITE), Logo(DARK_BLUE, 0.76)],
  "logo-square-dark": [Background(DARK), Logo(LIGHT_BLUE, 0.76)],
};

await save(versions.logo, path.join(SITE, "logo.svg"));
await save(versions["logo-dark"], path.join(SITE, "logo-dark.svg"));
await saveFavicon([16, 32, 48]);

await mkdir(IMAGES, { recursive: true });
for (const [name, objects] of Object.entries(versions)) {
  await save(objects, path.join(IMAGES, `${name}.svg`));
  await save(objects, path.join(IMAGES, `${name}.png`));
}
if (process.platform === "darwin") {
  await saveAppIcon();
}
