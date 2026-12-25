import { Alignment, Anchor, Slide, Text } from "presenter";

const fact = Text("A day on Venus is longer than a year on Venus.", {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  alignment: Alignment.CENTER,
  width: 2400,
  fontSize: 240,
  lineSpacing: 1.2,
});

export const slide = Slide({ objects: [fact] });
