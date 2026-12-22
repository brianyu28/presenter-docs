import { Anchor, Animate, Color, Easing, Slide } from "presenter";
import { Equation } from "presenter/equation";
import PresenterExample from "../components/PresenterExample";

const equation = Equation(String.raw`\key{x}{x}(a + b)`, {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 300,
  color: Color.WHITE,
});

const slide = Slide({
  objects: [equation],
  animations: [
    Animate(
      equation,
      { latex: String.raw`\key{x}{x}a + \key{x}{x}b` },
      { easing: Easing.CUBIC },
    ),
  ],
});

const code = `
const equation = Equation(String.raw\`\\key{x}{x}(a + b)\`, {
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [equation],
  animations: [
    Animate(equation, { latex: String.raw\`\\key{x}{x}a + \\key{x}{x}b\` }),
  ],
});
`;

export default function KeyedEquation() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
