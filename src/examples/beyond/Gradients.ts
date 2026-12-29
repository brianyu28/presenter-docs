import {
  Animate,
  Circle,
  Color,
  LinearGradient,
  Rectangle,
  Slide,
} from "presenter";

const orange = Color("#f59e0b");
const red = Color("#dc2626");
const blue = Color("#2563eb");

const sun = Circle({
  x: 1100,
  y: 1080,
  radius: 600,
  fillColor: LinearGradient({ colors: [orange, red], angle: 90 }),
});

const sky = Rectangle({
  x: 2000,
  y: 480,
  width: 1400,
  height: 1200,
  cornerRadius: 80,
  fillColor: LinearGradient({ colors: [blue, Color.TRANSPARENT] }),
});

export const slide = Slide({
  objects: [sun, sky],
  animations: [
    Animate(sky, {
      fillColor: LinearGradient({ colors: [blue, red, orange], angle: 90 }),
    }),
    Animate(sun, { fillColor: orange }),
  ],
});
