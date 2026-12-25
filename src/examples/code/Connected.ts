import { Animate, Arrow, Circle, Color, Slide } from "presenter";

const earth = Circle({
  x: 1000,
  y: 1080,
  radius: 360,
  fillColor: Color("#2563eb"),
});

const moon = Circle({
  x: 2900,
  y: 600,
  radius: 120,
  fillColor: Color("#9ca3af"),
});

const arrow = Arrow({ from: earth, to: moon, gap: 50, width: 20 });

export const slide = Slide({
  objects: [earth, moon, arrow],
  animations: [Animate(moon, { y: 1600 }), Animate(earth, { x: 1620, y: 400 })],
});
