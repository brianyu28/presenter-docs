import { Anchor, Animate, Color, Group, Rectangle, Slide } from "presenter";

const square = Rectangle({
  width: 700,
  height: 700,
  fillColor: Color("#2563eb"),
});

const group = Group([square], {
  x: 1920,
  y: 1080,
  width: 700,
  height: 700,
  anchor: Anchor.CENTER,
  // Turn and slant around the middle, instead of the top left
  rotateOriginX: 350,
  rotateOriginY: 350,
  skewOriginX: 350,
  skewOriginY: 350,
});

export const slide = Slide({
  objects: [group],
  animations: [
    Animate(group, { rotation: 45 }),
    Animate(group, { rotation: 0, skewX: 25 }),
    Animate(group, { skewX: 0, scaleX: 2 }),
    Animate(group, { scaleX: 1, scale: 0.5 }),
  ],
});
