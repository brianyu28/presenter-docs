import { Animate, Chart, ChartKind, Slide } from "presenter";

const chart = Chart({
  kind: ChartKind.DONUT,
  data: { Nitrogen: 78, Oxygen: 21, Other: 1 },
  x: 720,
  y: 280,
  width: 2400,
  height: 1600,
  fontSize: 120,
});

export const slide = Slide({
  objects: [chart],
  animations: [Animate(chart, { data: { Nitrogen: 3, Oxygen: 0, Other: 97 } })],
});
