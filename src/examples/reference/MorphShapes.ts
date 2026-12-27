import {
  Anchor,
  Circle,
  Color,
  Morph,
  Polygon,
  Position,
  Slide,
  Text,
} from "presenter";

const circle = Circle({
  x: 1920,
  y: 1080,
  radius: 500,
  anchor: Anchor.CENTER,
  fillColor: Color("#93c5fd"),
});

const word = Text("Hello", {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 600,
  color: Color("#f43f5e"),
});

const triangles = [1320, 2520].map((x) =>
  Polygon({
    points: [
      Position({ x, y: 700 }),
      Position({ x: x + 450, y: 1460 }),
      Position({ x: x - 450, y: 1460 }),
    ],
    fillColor: Color("#fbbf24"),
  }),
);

export const slide = Slide({
  objects: [circle, word, ...triangles],
  animations: [Morph(circle, word), Morph(word, triangles)],
});
