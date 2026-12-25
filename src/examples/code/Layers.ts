import { Circle, Color, Slide } from "presenter";

const red = Circle({
  x: 1500,
  y: 1080,
  radius: 500,
  fillColor: Color("#dc2626"),
});

const blue = Circle({
  x: 2340,
  y: 1080,
  radius: 500,
  fillColor: Color("#2563eb"),
  opacity: 0.8,
});

export const slide = Slide({ objects: [red, blue] });
