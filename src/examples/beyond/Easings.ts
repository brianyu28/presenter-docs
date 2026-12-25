import { Animate, Circle, Color, Easing, Slide } from "presenter";

const linear = Circle({
  x: 500,
  y: 600,
  radius: 200,
  fillColor: Color("#9ca3af"),
});
const cubic = Circle({
  x: 500,
  y: 1080,
  radius: 200,
  fillColor: Color("#2563eb"),
});
const springy = Circle({
  x: 500,
  y: 1560,
  radius: 200,
  fillColor: Color("#dc2626"),
});

// Goes past the end, and then settles
const spring = (t: number) =>
  t === 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(12 * t);

const duration = 1500;

export const slide = Slide({
  objects: [linear, cubic, springy],
  animations: [
    [
      Animate(linear, { x: 3200 }, { duration, easing: Easing.LINEAR }),
      Animate(cubic, { x: 3200 }, { duration }),
      Animate(springy, { x: 3200 }, { duration, easing: spring }),
    ],
  ],
});
