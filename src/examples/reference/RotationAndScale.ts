import { Anchor, Animate, Color, Rectangle, Slide, Text } from "presenter";

const square = Rectangle({
  x: 1100,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 700,
  height: 700,
  fillColor: Color("#2563eb"),
});

const text = Text("Hello", {
  x: 2100,
  y: 1080,
  anchor: Anchor.LEFT,
  fontSize: 300,
});

export const slide = Slide({
  objects: [square, text],
  animations: [
    Animate([square, text], { rotation: 45 }),
    Animate([square, text], { rotation: 0, scale: 1.5 }),
  ],
});
