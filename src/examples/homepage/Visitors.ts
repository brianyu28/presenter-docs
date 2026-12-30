import { Animate, Chart, Color, Slide, Text } from "presenter";

const data = { Mon: 60, Tue: 90, Wed: 50 };
const thu = { data: { ...data, Thu: 140 } };
const fri = { data: { ...thu.data, Fri: 210 } };

const total = Text(200, {
  format: { suffix: " visitors" },
  x: 360,
  y: 260,
  fontSize: 280,
  color: Color.WHITE,
});

const chart = Chart({
  data,
  x: 360,
  y: 760,
  width: 3120,
  height: 1160,
  fontSize: 100,
  color: Color.WHITE,
});

export const slide = Slide({
  backgroundColor: Color("#1c1c1c"),
  objects: [total, chart],
  animations: [
    [Animate(total, { value: 340 }), Animate(chart, thu)],
    [Animate(total, { value: 550 }), Animate(chart, fri)],
  ],
});
