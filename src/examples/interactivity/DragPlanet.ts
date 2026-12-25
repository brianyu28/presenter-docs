import { Circle, Color, Line, Slide, Variable } from "presenter";

const position = Variable({ x: 2700, y: 700 });

const sun = Circle({
  x: 1200,
  y: 1200,
  radius: 350,
  fillColor: Color("#f59e0b"),
});

const planet = Circle({
  x: position.map(({ x }) => x),
  y: position.map(({ y }) => y),
  radius: 200,
  fillColor: Color("#2563eb"),
  description: "Move the planet",
  onDrag: ({ centerX, centerY }) => position.set({ x: centerX, y: centerY }),
});

const line = Line({ from: sun, to: planet, width: 16, gap: 40 });

export const slide = Slide({ objects: [line, sun, planet] });
