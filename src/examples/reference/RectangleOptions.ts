import { Animate, Color, Draw, Rectangle, Slide } from "presenter";

const blue = Color("#2563eb");

const filled = Rectangle({
  x: 500,
  y: 680,
  width: 1200,
  height: 800,
  fillColor: blue,
});

const outlined = Rectangle({
  x: 2140,
  y: 680,
  width: 1200,
  height: 800,
  cornerRadius: 120,
  fillColor: Color.TRANSPARENT,
  strokeColor: blue,
  strokeWidth: 30,
});

export const slide = Slide({
  objects: [filled, outlined],
  animations: [Draw(outlined), Animate(filled, { cornerRadius: 400 })],
});
