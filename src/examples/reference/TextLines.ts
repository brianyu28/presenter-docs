import { Slide, Text, TextUnit } from "presenter";

const text = Text(
  [
    ["There are ", TextUnit("nine", { strikethrough: true }), " eight planets"],
    ["The largest is ", TextUnit("Jupiter", { underline: true })],
  ],
  { x: 400, y: 700, fontSize: 240, lineSpacing: 1.4 },
);

export const slide = Slide({ objects: [text] });
