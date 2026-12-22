import {
  Alignment,
  Anchor,
  Animate,
  Color,
  Easing,
  Grid,
  Slide,
  Text,
  VerticalAlignment,
} from "presenter";
import PresenterExample from "../components/PresenterExample";

const cards = [1, 2, 3, 4, 5, 6].map((number) =>
  Text(number, {
    width: 800,
    height: 500,
    alignment: Alignment.CENTER,
    verticalAlignment: VerticalAlignment.MIDDLE,
    fontSize: 200,
    color: Color.WHITE,
    backgroundColor: Color("#2563eb"),
    cornerRadius: 60,
  }),
);

const grid = Grid({
  items: cards,
  cols: 3,
  gapX: 80,
  gapY: 80,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
});

const slide = Slide({
  objects: [grid],
  animations: [
    Animate(grid, { cols: 2 }, { easing: Easing.CUBIC }),
    Animate(cards[0], { backgroundColor: Color("#db2777") }),
  ],
});

const code = `
import { Anchor, Animate, Color, Grid, Slide, Text } from "presenter";

const cards = [1, 2, 3, 4, 5, 6].map((number) =>
  Text(number, {
    width: 800,
    height: 500,
    backgroundColor: Color("#2563eb"),
    /* ... additional properties ... */
  }),
);

const grid = Grid({
  items: cards,
  cols: 3,
  gapX: 80,
  gapY: 80,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
});

const slide = Slide({
  objects: [grid],
  animations: [
    Animate(grid, { cols: 2 }),
    Animate(cards[0], { backgroundColor: Color("#db2777") }),
  ],
});
`;

export default function GridLayout() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
