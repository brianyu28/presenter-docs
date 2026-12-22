import { Animate, Arrow, Color, Easing, Line, Slide } from "presenter";
import PresenterExample from "../components/PresenterExample";

const line = Line({
  startX: 500,
  startY: 640,
  endX: 3340,
  endY: 640,
  width: 24,
  color: Color("#60a5fa"),
  dashLength: 120,
  dashGap: 60,
  drawn: 0,
});

const dots = Line({
  startX: 500,
  startY: 1080,
  endX: 3340,
  endY: 1080,
  width: 32,
  color: Color("#34d399"),
  isRounded: true,
  dashLength: 32,
  dashGap: 60,
  drawn: 0,
});

const arrow = Arrow({
  startX: 500,
  startY: 1520,
  endX: 3340,
  endY: 1520,
  width: 24,
  arrowheadSize: 120,
  color: Color("#fbbf24"),
  dashLength: 80,
  drawn: 0,
});

const options = { duration: 1200, easing: Easing.CUBIC };

const slide = Slide({
  objects: [line, dots, arrow],
  animations: [
    [
      Animate(line, { drawn: 1 }, options),
      Animate(dots, { drawn: 1 }, options),
      Animate(arrow, { drawn: 1 }, options),
    ],
  ],
});

const code = `
import { Arrow, Line } from "presenter";

const line = Line({
  dashLength: 120,
  dashGap: 60,
  /* ... additional properties ... */
});

// Dots are round dashes that are as long as the line is wide
const dots = Line({
  width: 32,
  isRounded: true,
  dashLength: 32,
  dashGap: 60,
  /* ... additional properties ... */
});

const arrow = Arrow({
  dashLength: 80,
  /* ... additional properties ... */
});
`;

export default function DashedLines() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
