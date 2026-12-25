import { Animate, Slide, Text } from "presenter";

const text = Text("A year on Mars is 687 Earth days", {
  x: 400,
  y: 960,
  fontSize: 180,
  length: 0,
});

export const slide = Slide({
  objects: [text],
  animations: [
    Text.writeOn(text),
    Animate(text, { text: "A year on Venus is 225 Earth days" }),
  ],
});
