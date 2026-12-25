import { Animate, Circle, Color, Slide } from "presenter";

const planet = Circle({
  x: 800,
  y: 1080,
  radius: 400,
  fillColor: Color("#2563eb"),
});

export const slide = Slide({
  objects: [planet],
  animations: [Animate(planet, { x: 3000 })],
});
