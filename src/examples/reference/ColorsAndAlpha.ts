import { Animate, Circle, Color, Slide, Transparent } from "presenter";

const blue = Color("#2563eb");

const circles = [blue, Color(37, 99, 235, 0.4), Transparent(blue)].map(
  (fillColor, i) =>
    Circle({
      x: 820 + i * 1100,
      y: 1080,
      radius: 400,
      fillColor,
      strokeColor: blue,
      strokeWidth: 20,
    }),
);

export const slide = Slide({
  objects: circles,
  animations: [Animate(circles, { fillColor: Color("#f59e0b") })],
});
