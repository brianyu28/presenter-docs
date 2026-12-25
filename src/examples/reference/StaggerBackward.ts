import { Animate, Color, Rectangle, Slide } from "presenter";

const bars = Array.from({ length: 8 }, (_, i) =>
  Rectangle({
    x: 480 + i * 370,
    y: 500,
    width: 280,
    height: 400,
    fillColor: Color("#2563eb"),
  }),
);

export const slide = Slide({
  objects: bars,
  animations: [
    Animate(bars, { y: 1260 }, { stagger: 100 }),
    // Starts with the last one
    Animate(bars, { y: 500 }, { stagger: -100 }),
  ],
});
