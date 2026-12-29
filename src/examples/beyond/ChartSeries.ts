import { Animate, Chart, ChartKind, Slide } from "presenter";

const chart = Chart({
  series: [
    { name: "Day", data: [15, 18, 22, 27] },
    { name: "Night", data: [6, 8, 12, 16] },
  ],
  categories: ["Mar", "Apr", "May", "Jun"],
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 120,
});

export const slide = Slide({
  objects: [chart],
  animations: [Animate(chart, { kind: ChartKind.LINE })],
});
