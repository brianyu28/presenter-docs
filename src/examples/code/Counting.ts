import { Anchor, Animate, Slide, Text } from "presenter";

const distance = Text(0, {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 360,
  format: { suffix: " km" },
});

export const slide = Slide({
  objects: [distance],
  animations: [Animate(distance, { value: 384400 }, { duration: 2000 })],
});
