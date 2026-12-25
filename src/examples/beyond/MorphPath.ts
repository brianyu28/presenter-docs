import {
  Anchor,
  Animate,
  Color,
  getSmoothPathInterpolator,
  Path,
  Slide,
} from "presenter";

const square = "M 10 10 L 90 10 L 90 90 L 10 90 Z";
const heart =
  "M 50 30 C 50 0 5 0 5 35 C 5 60 50 75 50 95 C 50 75 95 60 95 35 C 95 0 50 0 50 30 Z";

const shape = Path({
  path: square,
  viewboxWidth: 100,
  viewboxHeight: 100,
  x: 1920,
  y: 1080,
  width: 1400,
  height: 1400,
  anchor: Anchor.CENTER,
  fillColor: Color("#f43f5e"),
  strokeWidth: 0,
});

export const slide = Slide({
  objects: [shape],
  animations: [
    Animate(
      shape,
      { path: heart },
      { interpolators: [getSmoothPathInterpolator(square, heart)] },
    ),
  ],
});
