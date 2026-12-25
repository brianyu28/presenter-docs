import { Anchor, Circle, Color, Slide, Text } from "presenter";

const topLeft = Text("Top left", { x: 1920, y: 500, fontSize: 200 });

const center = Text("Center", {
  anchor: Anchor.CENTER,
  x: 1920,
  y: 1080,
  fontSize: 200,
});

const bottomRight = Text("Bottom right", {
  anchor: Anchor.BOTTOM_RIGHT,
  x: 1920,
  y: 1660,
  fontSize: 200,
});

const dots = [topLeft, center, bottomRight].map(({ x, y }) =>
  Circle({ x, y, radius: 30, fillColor: Color.RED }),
);

export const slide = Slide({
  objects: [topLeft, center, bottomRight, ...dots],
});
