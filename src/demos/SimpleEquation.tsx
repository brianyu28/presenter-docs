import { Anchor, Color, Slide } from "presenter";
import { Equation } from "presenter/equation";
import PresenterExample from "../components/PresenterExample";

const equation = Equation(
  String.raw`\sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}`,
  {
    x: 1920,
    y: 1080,
    anchor: Anchor.CENTER,
    fontSize: 250,
    color: Color.WHITE,
  },
);

const slide = Slide({
  objects: [equation],
});

const code = `
import { Anchor, Color, Slide } from "presenter";
import { Equation } from "presenter/equation";

const equation = Equation(
  String.raw\`\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2}\`,
  {
    x: 1920,
    y: 1080,
    anchor: Anchor.CENTER,
    fontSize: 250,
    color: Color.WHITE,
  },
);

const slide = Slide({
  objects: [equation],
});
`;

export default function SimpleEquation() {
  return <PresenterExample code={code} slide={slide} />;
}
