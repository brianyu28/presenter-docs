import { Animate, Chart, ChartKind, ChartScale, Slide } from "presenter";

// Each planet's distance from the Sun, and the length of its year
const chart = Chart({
  kind: ChartKind.SCATTER,
  data: [
    [0.4, 0.2],
    [0.7, 0.6],
    [1, 1],
    [1.5, 1.9],
    [5.2, 11.9],
    [9.6, 29.4],
    [19.2, 83.7],
    [30, 163.7],
  ],
  xTitle: "Distance from the Sun (AU)",
  yTitle: "Years to orbit",
  pointRadius: 30,
  fontSize: 90,
  x: 420,
  y: 250,
  width: 3000,
  height: 1660,
});

export const slide = Slide({
  objects: [chart],
  animations: [
    Animate(chart, { xScale: ChartScale.LOG, yScale: ChartScale.LOG }),
  ],
});
