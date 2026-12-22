import { Animate, Chart, Color, Easing, Slide } from "presenter";
import PresenterExample from "../components/PresenterExample";

const chart = Chart({
  kind: "line",
  data: { Jan: 210, Feb: 230, Mar: 225, Apr: 380, May: 350, Jun: 365 },
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 100,
  color: Color.WHITE,
});

const goal = { y: 300, label: "Goal" };
const launch = { x: "Apr", label: "Launch" };

const options = { duration: 1000, easing: Easing.CUBIC };

const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { annotations: [goal] }, options),
    Animate(chart, { annotations: [goal, launch] }, options),
  ],
});

const code = `
import { Animate, Chart, Slide } from "presenter";

const chart = Chart({
  kind: "line",
  data: { Jan: 210, Feb: 230, Mar: 225, Apr: 380, May: 350, Jun: 365 },
  /* ... additional properties ... */
});

const goal = { y: 300, label: "Goal" };
const launch = { x: "Apr", label: "Launch" };

const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { annotations: [goal] }),
    Animate(chart, { annotations: [goal, launch] }),
  ],
});
`;

export default function AnnotatedChart() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
