import { Anchor, Circle, Color, Draw, Path, Slide } from "presenter";

const sun = Circle({
  x: 1920,
  y: 1080,
  radius: 200,
  fillColor: Color("#f59e0b"),
});

const comet = Path({
  path: "M 0 5 C 90 5, 90 45, 0 45",
  viewboxWidth: 100,
  viewboxHeight: 50,
  x: 1920,
  y: 1080,
  width: 3000,
  height: 1500,
  anchor: Anchor.CENTER,
  strokeColor: Color("#7c3aed"),
  strokeWidth: 0.8,
});

export const slide = Slide({
  objects: [sun, comet],
  animations: [Draw(comet, 2000)],
});
