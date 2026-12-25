import { Animate, Slide, Text, type TextFormat } from "presenter";

const formats: TextFormat[] = [
  {},
  { style: "currency", currency: "USD" },
  { notation: "compact" },
  { prefix: "≈ ", suffix: " km" },
  (value) => `${Math.round(value / 60)} hours`,
];

const numbers = formats.map((format, i) =>
  Text(1200, { x: 400, y: 280 + i * 340, fontSize: 220, format }),
);

export const slide = Slide({
  objects: numbers,
  animations: [Animate(numbers, { value: 86400 }, 2000)],
});
