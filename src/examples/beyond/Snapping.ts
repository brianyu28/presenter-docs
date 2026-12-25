import {
  Anchor,
  Animate,
  Color,
  Rectangle,
  Slide,
  type Interpolator,
} from "presenter";

const box = Rectangle({
  x: 500,
  y: 1080,
  width: 400,
  height: 400,
  anchor: Anchor.CENTER,
  fillColor: Color("#7c3aed"),
});

const inSteps: Interpolator<number> = {
  check: (value, property): value is number =>
    property === "x" && typeof value === "number",
  interpolate: (from, to, progress) =>
    from + (to - from) * (Math.round(progress * 7) / 7),
};

export const slide = Slide({
  objects: [box],
  animations: [
    Animate(box, { x: 3300 }, { duration: 2000, interpolators: [inSteps] }),
  ],
});
