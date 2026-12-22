import { Animate, Chart, Color, Easing, Slide } from "presenter";
import PresenterExample from "../components/PresenterExample";

const chart = Chart({
  data: { Mon: 120, Tue: 150, Wed: 90 },
  drawn: 0,
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 100,
  color: Color.WHITE,
});

const options = { duration: 1000, easing: Easing.CUBIC };

const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { drawn: 1 }, options),
    Animate(
      chart,
      { data: { Mon: 80, Tue: 110, Wed: 170, Thu: 140 } },
      options,
    ),
    Animate(chart, { highlight: "Wed" }, options),
  ],
});

const code = `
import { Animate, Chart, Slide } from "presenter";

const chart = Chart({
  data: { Mon: 120, Tue: 150, Wed: 90 },
  drawn: 0,
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { drawn: 1 }),
    Animate(chart, { data: { Mon: 80, Tue: 110, Wed: 170, Thu: 140 } }),
    Animate(chart, { highlight: "Wed" }),
  ],
});
`;

export default function BarChart() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
