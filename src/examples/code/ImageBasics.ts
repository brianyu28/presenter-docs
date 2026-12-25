import { Anchor, Image, Slide } from "presenter";

const image = Image({
  imagePath: "/img/tutorial/solar-system.svg",
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 3200,
  cornerRadius: 80,
});

export const slide = Slide({ objects: [image] });
