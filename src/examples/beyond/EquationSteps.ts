import { Anchor, Animate, Slide } from "presenter";
import { Equation } from "presenter/equation";

const equation = Equation("2x + 6 = 14", {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 300,
});

export const slide = Slide({
  objects: [equation],
  animations: [
    Animate(equation, { latex: "2x = 14 - 6" }),
    Animate(equation, { latex: "2x = 8" }),
    Animate(equation, { latex: "x = 4" }),
  ],
});
