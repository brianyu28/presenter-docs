import { Animate, Circle, Color, Slide } from "presenter";

const planets = [
  Circle({ x: 500, y: 500, radius: 170, fillColor: Color("#9ca3af") }),
  Circle({ x: 500, y: 1080, radius: 170, fillColor: Color("#eab308") }),
  Circle({ x: 500, y: 1660, radius: 170, fillColor: Color("#2563eb") }),
] as const;

const [mercury, venus, earth] = planets;

export const slide = Slide({
  objects: [...planets],
  animations: [
    [
      Animate(mercury, { x: 3340 }),
      Animate(venus, { x: 3340 }, { duration: 2000 }),
      Animate(earth, { x: 3340 }, { duration: 1000, delay: 1000 }),
    ],
  ],
});
