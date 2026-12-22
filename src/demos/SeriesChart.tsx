import { Animate, Chart, Color, Easing, Slide } from "presenter";
import PresenterExample from "../components/PresenterExample";

const chart = Chart({
  series: [
    { name: "Hardware", data: [120, 150, 170, 160] },
    { name: "Software", data: [80, 110, 140, 190] },
  ],
  categories: ["Q1", "Q2", "Q3", "Q4"],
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
    Animate(chart, { stacked: true }, options),
    Animate(chart, { stacked: false, kind: "line" }, options),
  ],
});

const code = `
import { Animate, Chart, Slide } from "presenter";

const chart = Chart({
  series: [
    { name: "Hardware", data: [120, 150, 170, 160] },
    { name: "Software", data: [80, 110, 140, 190] },
  ],
  categories: ["Q1", "Q2", "Q3", "Q4"],
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { stacked: true }),
    Animate(chart, { stacked: false, kind: "line" }),
  ],
});
`;

export default function SeriesChart() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
