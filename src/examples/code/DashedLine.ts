import { Circle, Color, Line, Slide } from "presenter";

const rocket = Circle({ x: 700, y: 1500, radius: 80 });
const mars = Circle({
  x: 3000,
  y: 700,
  radius: 280,
  fillColor: Color("#dc2626"),
});

const route = Line({
  from: rocket,
  to: mars,
  gap: 60,
  width: 20,
  dashLength: 80,
  dashGap: 50,
});

export const slide = Slide({ objects: [rocket, mars, route] });
