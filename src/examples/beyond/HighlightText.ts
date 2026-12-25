import { Animate, FadeIn, Slide, Text, TextHighlight } from "presenter";

const text = Text(
  "Venus is the hottest planet, even though Mercury is closer.",
  {
    x: 400,
    y: 700,
    width: 3000,
    fontSize: 240,
    lineSpacing: 1.3,
  },
);

const highlight = TextHighlight({ text, match: "hottest planet" });

export const slide = Slide({
  objects: [highlight, text],
  animations: [FadeIn(highlight), Animate(highlight, { match: "Venus" })],
});
