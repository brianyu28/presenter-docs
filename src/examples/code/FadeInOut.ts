import { Anchor, FadeIn, FadeOut, Slide, Text } from "presenter";

const question = Text("Which planet is the largest?", {
  x: 1920,
  y: 900,
  anchor: Anchor.CENTER,
  fontSize: 200,
});

const answer = Text("Jupiter", {
  x: 1920,
  y: 1300,
  anchor: Anchor.CENTER,
  fontSize: 200,
});

export const slide = Slide({
  objects: [question, answer],
  animations: [FadeIn(answer), [FadeOut(question), FadeOut(answer)]],
});
