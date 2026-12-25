import { Alignment, Anchor, Color, Slide, Text } from "presenter";

const texts = [Alignment.LEFT, Alignment.CENTER, Alignment.RIGHT].map(
  (alignment, i) =>
    Text("Mercury\nVenus\nEarth", {
      x: 740 + i * 1180,
      y: 1080,
      anchor: Anchor.CENTER,
      alignment,
      width: 1000,
      fontSize: 180,
      paddingX: 60,
      paddingY: 60,
      backgroundColor: Color("#dbeafe"),
    }),
);

export const slide = Slide({ objects: texts });
