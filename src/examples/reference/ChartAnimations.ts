import { Animate, Chart, Draw, Slide } from "presenter";

const chart = Chart({
  data: { Venus: 0, Earth: 1, Mars: 2, Jupiter: 101, Saturn: 285 },
  x: 420,
  y: 330,
  width: 3000,
  height: 1500,
  fontSize: 110,
  showValues: true,
});

export const slide = Slide({
  objects: [chart],
  animations: [
    Draw(chart),
    Animate(chart, { highlight: "Saturn" }),
    // Changes the data, and moves the bars and axis to fit it
    Animate(chart, { highlight: null, data: { Venus: 0, Earth: 1, Mars: 2 } }),
    Animate(chart, { horizontal: true }),
  ],
});
