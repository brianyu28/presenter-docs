import { Slide, Text } from "presenter";
import { NumberInput, Open } from "presenter/live";

const guess = NumberInput("moons", {
  prompt: "How many moons does Mars have?",
  min: 0,
  max: 100,
  sample: [1, 2, 2, 3, 4, 10],
});

const responses = Text(guess.count, {
  x: 420,
  y: 600,
  fontSize: 280,
  format: { suffix: " guesses" },
});

const average = Text(
  guess.median.map((median) => `Typical guess: ${median ?? "–"}`),
  { x: 420, y: 1100, fontSize: 280 },
);

export const slide = Slide({
  objects: [guess, responses, average],
  animations: [Open(guess)],
});
