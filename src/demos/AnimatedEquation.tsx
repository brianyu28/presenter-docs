import { Anchor, Animate, Color, Easing, Slide } from "presenter";
import { Equation } from "presenter/equation";
import PresenterExample from "../components/PresenterExample";

const equation = Equation("2x + 6 = 14", {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 300,
  color: Color.WHITE,
});

const options = { easing: Easing.CUBIC };

const slide = Slide({
  objects: [equation],
  animations: [
    Animate(equation, { latex: "2x = 14 - 6" }, options),
    Animate(equation, { latex: "2x = 8" }, options),
    Animate(equation, { latex: String.raw`x = \frac{8}{2}` }, options),
    Animate(equation, { latex: "x = 4" }, options),
  ],
});

const code = `
import { Animate, Slide } from "presenter";
import { Equation } from "presenter/equation";

const equation = Equation("2x + 6 = 14", {
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [equation],
  animations: [
    Animate(equation, { latex: "2x = 14 - 6" }),
    Animate(equation, { latex: "2x = 8" }),
    Animate(equation, { latex: String.raw\`x = \\frac{8}{2}\` }),
    Animate(equation, { latex: "x = 4" }),
  ],
});
`;

export default function AnimatedEquation() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
