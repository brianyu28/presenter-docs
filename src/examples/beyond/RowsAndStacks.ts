import {
  Anchor,
  Animate,
  Circle,
  Color,
  Row,
  Slide,
  Stack,
  Text,
} from "presenter";

const Planet = (name: string, radius: number, color: string) =>
  Stack(
    [
      Circle({ radius, fillColor: Color(color) }),
      Text(name, { fontSize: 140 }),
    ],
    { gap: 60 },
  );

const row = Row(
  [
    Planet("Mercury", 140, "#9ca3af"),
    Planet("Venus", 330, "#eab308"),
    Planet("Earth", 350, "#2563eb"),
  ],
  { gap: 200, x: 1920, y: 1080, anchor: Anchor.CENTER },
);

export const slide = Slide({
  objects: [row],
  animations: [Animate(row, { gapX: 400 })],
});
