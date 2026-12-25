import { Chart, Slide, Text } from "presenter";
import { NumberInput, Open } from "presenter/live";

const guess = NumberInput("distance", {
  prompt: "How far away is the Moon, in thousands of kilometers?",
  min: 0,
  max: 1000,
  sample: [40, 150, 200, 250, 300, 320, 380, 384, 400, 450, 500, 620, 900],
});

const chart = Chart({
  data: guess
    .histogram(10)
    .map((bins) =>
      bins.map(({ start, end, count }) => ({ x: `${start}–${end}`, y: count })),
    ),
  barGap: 0.05,
  x: 420,
  y: 640,
  width: 3000,
  height: 1200,
  fontSize: 70,
});

const average = Text(
  guess.mean.map((mean) => mean ?? 0),
  {
    x: 420,
    y: 280,
    fontSize: 200,
    format: { prefix: "Average: ", maximumFractionDigits: 0 },
  },
);

export const slide = Slide({
  objects: [guess, average, chart],
  animations: [Open(guess)],
});
