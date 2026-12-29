import {
  Anchor,
  Animate,
  Chart,
  ChartKind,
  Circle,
  Color,
  Slide,
  Text,
} from "presenter";

const chart = Chart({
  kind: ChartKind.LINE,
  data: [3, 5, 4, 8, 12, 9],
  categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  overlay: (plot) => [
    Circle({
      ...plot.at("May", 12),
      radius: 60,
      fillColor: Color.TRANSPARENT,
      strokeColor: Color("#dc2626"),
      strokeWidth: 16,
    }),
    Text("Meteor shower", {
      x: plot.x("May") - 100,
      y: plot.y(12),
      anchor: Anchor.RIGHT,
      fontSize: 100,
      color: Color("#dc2626"),
    }),
  ],
  fontSize: 90,
  yMax: 14,
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
});

export const slide = Slide({
  objects: [chart],
  animations: [Animate(chart, { yMax: 30 })],
});
