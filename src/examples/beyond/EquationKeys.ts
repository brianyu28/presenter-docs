import { Anchor, Animate, Slide } from "presenter";
import { Equation } from "presenter/equation";

const equation = Equation(String.raw`\key{x}{x}(a + b)`, {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 300,
});

export const slide = Slide({
  objects: [equation],
  animations: [
    Animate(equation, { latex: String.raw`\key{x}{x}a + \key{x}{x}b` }),
  ],
});
