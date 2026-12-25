import { Anchor, Circle, Color, Rectangle, Slide, Text } from "presenter";

const box = { x: 720, y: 360, width: 2400, height: 1440 };

const anchors = Object.entries(Anchor);

// Every label's anchor is at a dot, on the same point of the box
const labels = anchors.map(([name, anchor], i) =>
  Text(name, {
    x: box.x + (box.width / 2) * (i % 3),
    y: box.y + (box.height / 2) * Math.floor(i / 3),
    anchor,
    fontSize: 110,
    paddingX: 30,
    paddingY: 20,
  }),
);

export const slide = Slide({
  objects: [
    Rectangle({ ...box, fillColor: Color("#dbeafe") }),
    ...labels,
    ...labels.map(({ x, y }) =>
      Circle({ x, y, radius: 24, fillColor: Color("#dc2626") }),
    ),
  ],
});
