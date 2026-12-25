import { Animate, Circle, Color, Pause, Sequence, Slide } from "presenter";

const planet = Circle({
  x: 700,
  y: 1080,
  radius: 250,
  fillColor: Color("#2563eb"),
});

const moon = Circle({
  x: 1150,
  y: 1080,
  radius: 80,
  fillColor: Color("#9ca3af"),
});

export const slide = Slide({
  objects: [planet, moon],
  animations: [
    Sequence([
      [Animate(planet, { x: 2500 }), Animate(moon, { x: 2950 })],
      Pause(500),
      Animate(planet, { radius: 400 }),
      Pause(-500), // Start the next one before that ends
      Animate(moon, { x: 3150 }),
    ]),
  ],
});
