import { Slide } from "presenter";
import { Terminal } from "presenter-code";

const terminal = Terminal({
  prompt: null,
  text: ["How many planets are there?", { write: "Your guess: " }],
  window: { title: "guess.py" },
  cols: 32,
  lines: 6,
  x: 420,
  y: 480,
  fontSize: 140,
});

export const slide = Slide({
  objects: [terminal.group],
  animations: [
    terminal.print([
      { input: "9" },
      { text: "Too many!", color: "yellow" },
      { write: "Your guess: " },
    ]),
    terminal.print([{ input: "8" }, { text: "Got it!", color: "green" }]),
  ],
});
