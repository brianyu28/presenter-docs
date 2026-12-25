import { Anchor, Animate, Circle, Color, Easing, Slide, Text } from "presenter";

const rows = Object.entries(Easing).map(([name, easing], i) => {
  const y = 360 + i * 360;
  return {
    easing,
    ball: Circle({ x: 1500, y, radius: 120, fillColor: Color("#2563eb") }),
    label: Text(name, { x: 200, y, anchor: Anchor.LEFT, fontSize: 130 }),
  };
});

export const slide = Slide({
  objects: rows.flatMap(({ ball, label }) => [ball, label]),
  animations: [
    rows.map(({ ball, easing }) =>
      Animate(ball, { x: 3500 }, { duration: 1500, easing }),
    ),
  ],
});
