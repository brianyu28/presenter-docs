import { Circle, Color, Polygon, Rectangle, Slide } from "presenter";

const rectangle = Rectangle({
  x: 300,
  y: 680,
  width: 900,
  height: 800,
  cornerRadius: 80,
  fillColor: Color("#2563eb"),
});

const circle = Circle({
  x: 1920,
  y: 1080,
  radius: 420,
  fillColor: Color("#f59e0b"),
});

const triangle = Polygon({
  points: [
    { x: 3100, y: 640 },
    { x: 3560, y: 1480 },
    { x: 2640, y: 1480 },
  ],
  fillColor: Color("#dc2626"),
});

export const slide = Slide({ objects: [rectangle, circle, triangle] });
