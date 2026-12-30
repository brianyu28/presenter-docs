import { Anchor, Animate, Color, Rectangle, Slide } from "presenter";

const bars = Array.from({ length: 30 }, (_, i) =>
  Rectangle({
    anchor: Anchor.CENTER,
    x: 180 + 120 * i,
    y: 1080,
    width: 70,
    height: 70,
    cornerRadius: 35,
    fillColor: Color(8 * i, 120, 255),
  }),
);

const grow = bars.map((bar, i) => {
  const height = 800 + 600 * Math.sin(i / 3);
  return Animate(bar, { height }, { delay: 40 * i });
});

export const slide = Slide({
  backgroundColor: Color("#1c1c1c"),
  objects: bars,
  animations: [grow],
});
