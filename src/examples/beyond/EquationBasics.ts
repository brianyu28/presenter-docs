import { Anchor, Slide } from "presenter";
import { Equation } from "presenter/equation";

const equation = Equation(String.raw`F = G \frac{m_1 m_2}{r^2}`, {
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 300,
});

export const slide = Slide({ objects: [equation] });
