import { Animate, Color, Easing, Rectangle, Slide } from "presenter";

const box = Rectangle({
  x: 400,
  y: 780,
  width: 600,
  height: 600,
  fillColor: Color("#2563eb"),
});

export const slide = Slide({
  objects: [box],
  animations: [
    // One property, for the usual 1000 milliseconds
    Animate(box, { x: 2840 }),
    // Several properties, for 500
    Animate(box, { cornerRadius: 300, fillColor: Color("#dc2626") }, 500),
    // With more options
    Animate(box, { x: 400 }, { duration: 2000, easing: Easing.BACK_IN_OUT }),
  ],
});
