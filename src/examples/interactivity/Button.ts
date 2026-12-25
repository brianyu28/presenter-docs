import { Anchor, Circle, Color, Slide, Text, Variable } from "presenter";

const isDay = Variable(true);

const sun = Circle({
  x: 1920,
  y: 900,
  radius: 500,
  fillColor: isDay.map((day) => Color(day ? "#f59e0b" : "#475569")),
  description: "Change between day and night",
  onClick: () => isDay.set((day) => !day),
});

const label = Text(
  isDay.map((day) => (day ? "Day" : "Night")),
  { x: 1920, y: 1700, anchor: Anchor.CENTER, fontSize: 240 },
);

export const slide = Slide({ objects: [sun, label] });
