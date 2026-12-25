import { Animate, Circle, Color, Draw, Slide, Transparent } from "presenter";

const blue = Color("#2563eb");

const circle = Circle({
  x: 1920,
  y: 1080,
  radius: 600,
  fillColor: Transparent(blue),
  strokeColor: blue,
  strokeWidth: 40,
});

export const slide = Slide({
  objects: [circle],
  animations: [Draw(circle), Animate(circle, { fillColor: blue })],
});
