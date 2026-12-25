import { Anchor, Animate, Circle, Color, Mask, Slide } from "presenter";

const moon = Circle({
  x: 1400,
  y: 1080,
  radius: 420,
  fillColor: Color("#475569"),
});

const window = Mask([moon], {
  x: 1920,
  y: 1080,
  width: 1200,
  height: 1200,
  anchor: Anchor.CENTER,
  preview: true,
});

export const slide = Slide({
  objects: [window],
  animations: [Animate(moon, { x: 1920 }), Animate(moon, { x: 2800 })],
});
