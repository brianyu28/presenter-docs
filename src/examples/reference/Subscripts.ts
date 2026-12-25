import { Slide, Text, TextUnit } from "presenter";

const water = Text(
  [
    ["H", TextUnit("2", { subscript: true }), "O"],
    ["6.02 × 10", TextUnit("23", { superscript: true })],
  ],
  { x: 400, y: 600, fontSize: 320, lineSpacing: 1.3 },
);

export const slide = Slide({ objects: [water] });
