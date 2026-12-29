import { Animate, Chart, ChartKind, Slide } from "presenter";

const chart = Chart({
  kind: ChartKind.LINE,
  data: { Jan: 210, Feb: 230, Mar: 225, Apr: 380, May: 350, Jun: 365 },
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 120,
});

const goal = { y: 300, label: "Goal" };
const launch = { x: "Apr", label: "Launch" };

export const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { annotations: [goal] }),
    Animate(chart, { annotations: [goal, launch] }),
  ],
});
