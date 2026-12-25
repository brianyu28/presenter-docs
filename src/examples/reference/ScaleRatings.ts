import { Chart, Slide, Text } from "presenter";
import { Open, Scale } from "presenter/live";

const rating = Scale("excitement", {
  prompt: "How excited are you about Mars?",
  labels: ["Not at all", "Very"],
  sample: [2, 3, 3, 4, 4, 4, 5, 5, 5, 5, 5],
});

const chart = Chart({
  data: rating.distribution.map((points) =>
    points.map(({ value, count }) => ({ x: `${value}`, y: count })),
  ),
  x: 420,
  y: 640,
  width: 3000,
  height: 1200,
  fontSize: 120,
});

const average = Text(
  rating.mean.map((mean) => mean ?? 0),
  {
    x: 420,
    y: 280,
    fontSize: 200,
    format: { suffix: " out of 5", maximumFractionDigits: 1 },
  },
);

export const slide = Slide({
  objects: [rating, average, chart],
  animations: [Open(rating)],
});
