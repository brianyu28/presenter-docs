import {
  Alignment,
  Anchor,
  Animate,
  Circle,
  Color,
  Easing,
  FontWeight,
  Row,
  Slide,
  Stack,
  Text,
} from "presenter";
import PresenterExample from "../components/PresenterExample";

const planets = [
  { name: "Mercury", color: Color("#9ca3af"), radius: 90 },
  { name: "Venus", color: Color("#fbbf24"), radius: 150 },
  { name: "Earth", color: Color("#2563eb"), radius: 160 },
].map(({ name, color, radius }) =>
  Stack(
    [
      Circle({ radius, fillColor: color }),
      Text(name, { color: Color.WHITE, fontSize: 120 }),
    ],
    { gap: 40 },
  ),
);

const row = Row(planets, { gap: 200 });

const title = Text("Planets", {
  color: Color.WHITE,
  fontSize: 240,
  fontWeight: FontWeight.BOLD,
});

const stack = Stack([title, row], {
  gap: 160,
  alignX: Alignment.LEFT,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
});

const slide = Slide({
  objects: [stack],
  animations: [Animate(row, { gapX: 400 }, { easing: Easing.CUBIC })],
});

const code = `
import { Alignment, Anchor, Animate, Row, Slide, Stack, Text } from "presenter";

const row = Row([mercury, venus, earth], { gap: 200 });

const stack = Stack([title, row], {
  gap: 160,
  alignX: Alignment.LEFT,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
});

const slide = Slide({
  objects: [stack],
  animations: [Animate(row, { gapX: 400 })],
});
`;

export default function RowAndStack() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
