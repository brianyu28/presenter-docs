import { Animate, Chart, Draw, Slide } from "presenter";

const data = { Earth: 1, Neptune: 3.9, Saturn: 9.4, Jupiter: 11.2 };
const chart = Chart({
  data,
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 120,
  showValues: true,
  drawn: 0,
});

export const slide = Slide({
  objects: [chart],
  animations: [
    Draw(chart),
    Animate(chart, {
      data: { ...data, Sun: 109 },
    }),
  ],
});
