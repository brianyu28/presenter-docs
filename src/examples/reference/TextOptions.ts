import { Animate, Color, Easing, Slide, Text } from "presenter";

const text = Text("The Solar System", {
  x: 400,
  y: 900,
  fontSize: 260,
  color: Color("#2563eb"),
});

export const slide = Slide({
  objects: [text],
  animations: [
    Animate(text, { fontSize: 360, color: Color("#dc2626") }),
    Animate(text, { length: 9 }, { easing: Easing.LINEAR }),
    Animate(text, { length: null }, { easing: Easing.LINEAR }),
  ],
});
