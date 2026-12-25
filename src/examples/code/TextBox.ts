import { Anchor, Color, Slide, Text } from "presenter";

const label = Text("Planet Earth", {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 200,
  color: Color.WHITE,
  backgroundColor: Color("#2563eb"),
  cornerRadius: 60,
  paddingX: 120,
  paddingY: 60,
});

export const slide = Slide({ objects: [label] });
