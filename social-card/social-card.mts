/**
 * Draws the site's social card, and the walls of small slides at the top of the homepage, as
 * Presenter.js slides. Run `npm run social-card` to save them to `static/img`.
 *
 * Text needs Hanken Grotesk to be installed: https://fonts.google.com/specimen/Hanken+Grotesk
 */
import {
  Anchor,
  Circle,
  Color,
  FontWeight,
  Group,
  Path,
  Polygon,
  Presentation,
  Rectangle,
  Slide,
  type SlideObject,
  Text,
} from "presenter";
import { ImageRenderer } from "presenter/export";
import path from "node:path";

const FONT = "Hanken Grotesk";

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

/*
 * Pictures on the small slides
 */

const SLIDE = { width: 440, height: 264, gap: 34 };

/** Draws a picture, given a function that returns its color at some opacity, and the slide's color. */
type Picture = (ink: (alpha: number) => Color, fill: Color) => SlideObject[];

const STRONG = 0.95;
const SOFT = 0.5;

const Bar = (x: number, y: number, width: number, height: number, fillColor: Color, cornerRadius = Math.min(width, height) / 2) =>
  Rectangle({ x, y, width, height, cornerRadius, fillColor });

const Dot = (x: number, y: number, radius: number, fillColor: Color) => Circle({ x, y, radius, fillColor });

const Ring = (x: number, y: number, radius: number, strokeColor: Color, strokeWidth = 6) =>
  Circle({ x, y, radius, fillColor: Color.TRANSPARENT, strokeColor, strokeWidth });

const Stroke = (path: string, strokeColor: Color, strokeWidth = 12, dashLength = 0) =>
  Path({
    path,
    width: SLIDE.width,
    height: SLIDE.height,
    viewboxWidth: SLIDE.width,
    viewboxHeight: SLIDE.height,
    strokeColor,
    strokeWidth,
    dashLength,
    dashGap: dashLength === 0 ? null : 24,
    isRounded: true,
    isRoundedLineJoin: true,
  });

const Shape = (points: [number, number][], fillColor: Color) =>
  Polygon({ points: points.map(([x, y]) => ({ x, y })), fillColor, strokeWidth: 0 });

const PICTURES: Record<string, Picture> = {
  easing: (ink) => [
    Stroke("M 70 206 C 220 206 220 58 370 58", ink(STRONG)),
    Dot(70, 206, 17, ink(STRONG)),
    Dot(370, 58, 17, ink(STRONG)),
  ],
  orbit: (ink) => [Ring(220, 132, 84, ink(SOFT)), Dot(220, 132, 34, ink(STRONG)), Dot(286, 80, 16, ink(STRONG))],
  title: (ink) => [Bar(70, 86, 250, 40, ink(STRONG), 12), Bar(70, 154, 160, 22, ink(SOFT))],
  cube: (ink) => [
    Shape([[220, 42], [298, 87], [220, 132], [142, 87]], ink(STRONG)),
    Shape([[142, 87], [220, 132], [220, 222], [142, 177]], ink(0.6)),
    Shape([[298, 87], [220, 132], [220, 222], [298, 177]], ink(0.35)),
  ],
  barChart: (ink) =>
    [0.35, 0.6, 0.45, 0.9].map((value, index) =>
      Bar(94 + 70 * index, 212 - 170 * value, 44, 170 * value, ink(STRONG), 8),
    ),
  photo: (ink) => [
    Dot(312, 82, 24, ink(STRONG)),
    Shape([[196, 212], [274, 122], [352, 212]], ink(SOFT)),
    Shape([[78, 212], [180, 76], [282, 212]], ink(STRONG)),
  ],
  flow: (ink) => [
    Bar(60, 92, 110, 80, ink(STRONG), 14),
    Stroke("M 194 132 L 240 132 M 224 114 L 242 132 L 224 150", ink(SOFT), 9),
    Rectangle({ x: 270, y: 92, width: 110, height: 80, cornerRadius: 14, fillColor: Color.TRANSPARENT, strokeColor: ink(STRONG), strokeWidth: 9 }),
  ],
  pie: (ink) => [
    Path({ x: 0, y: 0, width: 440, height: 264, viewboxWidth: 440, viewboxHeight: 264, path: "M 214 138 L 214 54 A 84 84 0 1 0 298 138 Z", fillColor: ink(SOFT), strokeWidth: 0 }),
    Path({ x: 0, y: 0, width: 440, height: 264, viewboxWidth: 440, viewboxHeight: 264, path: "M 228 124 L 228 40 A 84 84 0 0 1 312 124 Z", fillColor: ink(STRONG), strokeWidth: 0 }),
  ],
  motion: (ink) =>
    [0.14, 0.26, 0.42, 0.62, STRONG].map((alpha, index) => Dot([86, 114, 168, 240, 330][index], 132, 42, ink(alpha))),
  terminal: (ink) => [Stroke("M 92 92 L 138 132 L 92 172", ink(STRONG), 16), Bar(168, 160, 100, 18, ink(SOFT), 4)],
  tree: (ink) => [
    Stroke("M 220 74 L 110 190 M 220 74 L 220 190 M 220 74 L 330 190", ink(SOFT), 7),
    Dot(220, 74, 28, ink(STRONG)),
    ...[110, 220, 330].map((x) => Dot(x, 190, 22, ink(STRONG))),
  ],
  poll: (ink) =>
    [0.85, 0.5, 0.25].flatMap((value, index) => [
      Bar(70, 64 + 52 * index, 300, 30, ink(0.25)),
      Bar(70, 64 + 52 * index, 300 * value, 30, ink(STRONG)),
    ]),
  letters: (ink) => [
    Text("Aa", { x: 220, y: 132, anchor: Anchor.CENTER, fontFamily: FONT, fontSize: 170, fontWeight: FontWeight.SEMI_BOLD, color: ink(STRONG) }),
  ],
  projectile: (ink) => [
    Stroke("M 82 204 Q 210 -44 330 160", ink(SOFT), 9, 1),
    Dot(338, 176, 24, ink(STRONG)),
  ],
  table: (ink) =>
    range(9).map((index) =>
      Bar(74 + 102 * (index % 3), 62 + 50 * Math.floor(index / 3), 88, 38, ink(index < 3 ? STRONG : 0.35), 7),
    ),
  shapes: (ink) => [
    Shape([[60, 172], [106, 92], [152, 172]], ink(STRONG)),
    Bar(182, 94, 78, 78, ink(STRONG), 8),
    Dot(334, 133, 42, ink(STRONG)),
  ],
  wave: (ink) =>
    range(9).map((index) => {
      const height = 92 + 56 * Math.sin(index / 1.3 - 0.4);
      return Bar(70 + 35 * index, 132 - height / 2, 20, height, ink(STRONG));
    }),
  bullets: (ink) =>
    [220, 160, 200].flatMap((length, index) => [
      Dot(88, 78 + 54 * index, 13, ink(STRONG)),
      Bar(122, 68 + 54 * index, length, 20, ink(SOFT)),
    ]),
  selection: (ink) => [
    Rectangle({ x: 110, y: 72, width: 220, height: 120, fillColor: ink(0.2), strokeColor: ink(STRONG), strokeWidth: 7 }),
    ...[[110, 72], [330, 72], [110, 192], [330, 192]].map(([x, y]) => Bar(x - 15, y - 15, 30, 30, ink(1), 5)),
  ],
  question: (ink, fill) => [
    Shape([[150, 180], [150, 226], [204, 180]], ink(1)),
    Bar(110, 48, 220, 140, ink(1), 34),
    ...[170, 220, 270].map((x) => Dot(x, 118, 13, fill)),
  ],
  timeline: (ink) => [
    Bar(70, 128, 300, 8, ink(SOFT)),
    ...[84, 175, 265, 356].map((x) => Dot(x, 132, 22, ink(STRONG))),
  ],
  donut: (ink) => [Ring(220, 132, 72, ink(0.35), 26), Stroke("M 220 60 A 72 72 0 1 1 151.5 154.2", ink(STRONG), 26)],
  layers: (ink) =>
    [0.35, 0.6, STRONG].map((alpha, index) => {
      const y = 168 - 36 * index;
      return Shape([[220, y - 48], [316, y], [220, y + 48], [124, y]], ink(alpha));
    }),
  number: (ink) => [
    Text("42", { x: 220, y: 132, anchor: Anchor.CENTER, fontFamily: FONT, fontSize: 170, fontWeight: FontWeight.SEMI_BOLD, color: ink(STRONG) }),
  ],
  play: (ink) => [Ring(220, 132, 82, ink(SOFT), 8), Shape([[196, 90], [264, 132], [196, 174]], ink(STRONG))],
  braces: (ink) => [
    Text("{ }", { x: 220, y: 126, anchor: Anchor.CENTER, fontFamily: FONT, fontSize: 160, fontWeight: FontWeight.SEMI_BOLD, color: ink(STRONG) }),
  ],
  lineChart: (ink) => [
    Stroke("M 74 52 L 74 208 L 370 208", ink(SOFT), 7),
    Stroke("M 112 168 L 180 112 L 244 142 L 346 66", ink(STRONG)),
  ],
};

/*
 * Walls of small slides
 */

interface WallProps {
  /** The size of the image, since slides outside of it are left out. */
  readonly size: { readonly width: number; readonly height: number };
  /** Where the corner of the first slide goes. The wall turns around it. */
  readonly x: number;
  readonly y: number;
  readonly rotation: number;
  /** The first column and row, which can be before the first slide's. */
  readonly firstColumn?: number;
  readonly firstRow?: number;
  /** Whether every other row is offset, rather than every other column. */
  readonly isBrick?: boolean;
  /** The names of the pictures in each column, from the top. */
  readonly pictures: readonly (readonly string[])[];
}

const SCALE = 0.86;
const BLUES = [Color("#3481ff"), Color("#1f4fae"), Color("#6f9bff")];

/** A wall of small slides, which each have a different picture. */
function Wall({ size, x, y, rotation, firstColumn = 0, firstRow = 0, isBrick = false, pictures }: WallProps) {
  const { width, height, gap } = SLIDE;
  const angle = (rotation * Math.PI) / 180;
  const used = new Set<string>();

  const isVisible = (left: number, top: number) => {
    const corners = [[left, top], [left + width, top], [left, top + height], [left + width, top + height]];
    const xs = corners.map(([a, b]) => x + SCALE * (a * Math.cos(angle) - b * Math.sin(angle)));
    const ys = corners.map(([a, b]) => y + SCALE * (a * Math.sin(angle) + b * Math.cos(angle)));
    return Math.max(...xs) > 0 && Math.min(...xs) < size.width && Math.max(...ys) > 0 && Math.min(...ys) < size.height;
  };

  const slides = pictures.flatMap((names, index) => {
    const column = firstColumn + index;
    const remaining = [...names];
    return range(20).flatMap((rowIndex) => {
      const row = firstRow + rowIndex;
      const left = (column + (isBrick && row % 2 !== 0 ? 0.5 : 0)) * (width + gap);
      const top = (row + (!isBrick && column % 2 !== 0 ? 0.5 : 0)) * (height + gap);
      if (!isVisible(left, top)) {
        return [];
      }
      const name = remaining.shift();
      if (name === undefined || used.has(name)) {
        throw new Error(name === undefined ? `Column ${index + 1} needs another picture.` : `"${name}" is used twice.`);
      }
      used.add(name);
      // Slides that touch are never the same color
      const color = BLUES[(((isBrick ? column + 2 * row : row + 2 * column) % 3) + 3) % 3];
      const ink = (alpha: number) => Color(255, 255, 255, alpha);
      return Group([Rectangle({ width, height, cornerRadius: 22, fillColor: color }), ...PICTURES[name](ink, color)], {
        x: left,
        y: top,
      });
    });
  });
  return Group([Group(slides, { rotation })], { x, y, scale: SCALE });
}

/*
 * Images
 */

async function save(filename: string, size: WallProps["size"], backgroundColor: Color, objects: SlideObject[], resolution = 1) {
  await new ImageRenderer({
    presentation: Presentation({ title: filename, size, backgroundColor, slides: [Slide({ objects })] }),
    getFilenameForImage: () => filename,
    imageFormat: filename.endsWith(".webp") ? "webp" : "png",
    resolution,
  }).save(path.join(import.meta.dirname, "../static/img"));
}

const card = { width: 2400, height: 1260 };
await save("presenter-social-card.png", card, Color("#1c1c1c"), [
  Wall({
    size: card,
    x: 1085,
    y: -150,
    rotation: -9.5,
    firstRow: -6,
    pictures: [
      ["title", "braces", "orbit", "barChart", "question", "cube"],
      ["table", "easing", "tree", "terminal", "flow", "motion"],
      ["lineChart", "photo", "shapes", "selection", "pie", "poll"],
      ["play", "wave", "number", "donut", "timeline", "layers"],
    ],
  }),
  Text("Presenter.js", {
    x: 136,
    y: 395,
    color: Color.WHITE,
    fontFamily: FONT,
    fontSize: 186,
    fontWeight: FontWeight.BOLD,
    letterSpacing: 0.985,
  }),
  Text("Build animated slides\nwith code", {
    x: 136,
    y: 655,
    color: Color("#a9adbd"),
    fontFamily: FONT,
    fontSize: 80,
    fontWeight: FontWeight.MEDIUM,
    lineSpacing: 1.25,
  }),
]);

/** Sharp on high-resolution screens up to about 2600 pixels wide */
const HOME_RESOLUTION = 2;

// Beside the text on the homepage, which shows as much of its height as it has room for
const beside = { width: 1300, height: 1300 };
await save("home-slides-beside.webp", beside, Color.TRANSPARENT, [
  Wall({
    size: beside,
    x: 0,
    y: -150,
    rotation: -9.5,
    firstRow: -6,
    pictures: [
      ["title", "braces", "orbit", "barChart", "question", "cube", "letters"],
      ["table", "easing", "tree", "terminal", "flow", "motion", "bullets"],
      ["lineChart", "photo", "shapes", "selection", "pie", "poll", "projectile"],
      ["play", "wave", "number", "donut", "timeline", "layers"],
    ],
  }),
], HOME_RESOLUTION);

// Below the text on the homepage, on small screens
const below = { width: 1400, height: 780 };
await save("home-slides-below.webp", below, Color.TRANSPARENT, [
  Wall({
    size: below,
    x: -60,
    y: 130,
    rotation: -5,
    isBrick: true,
    firstColumn: -1,
    pictures: [
      ["title", "table", "timeline"],
      ["braces", "easing", "motion", "wave"],
      ["photo", "barChart", "question", "cube"],
      ["orbit", "terminal", "pie", "shapes"],
      ["selection", "tree", "poll", "donut"],
    ],
  }),
], HOME_RESOLUTION);
