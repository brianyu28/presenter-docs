import { Animate, Circle, Color, Slide } from "presenter";

const planet = Circle({
  x: 800,
  y: 1080,
  radius: 400,
  fillColor: Color("#2563eb"),
});

const moon = Circle({
  x: 1500,
  y: 1080,
  radius: 100,
  fillColor: Color("#9ca3af"),
});

export const slide = Slide({
  objects: [planet, moon],
  animations: [
    // The first build
    Animate(planet, { fillColor: Color("#dc2626") }),
    // The second build, where both move together
    [Animate(planet, { x: 2340 }), Animate(moon, { x: 3040 })],
  ],
});
