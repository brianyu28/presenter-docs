import { Animate, Circle, Color, Pause, Slide } from "presenter";

const planets = ["#9ca3af", "#eab308", "#2563eb"].map((color, i) =>
  Circle({
    x: 500,
    y: 500 + i * 580,
    radius: 170,
    fillColor: Color(color),
  }),
);
const [mercury, venus, earth] = planets as [Circle, Circle, Circle];

export const slide = Slide({
  objects: planets,
  animations: [
    [
      Animate(mercury, { x: 3340 }, { block: true }),
      // Waits for Mercury to arrive
      Animate(venus, { x: 3340 }),
      Pause(500),
      // Waits for Mercury, and then for the pause
      Animate(earth, { x: 3340 }),
    ],
  ],
});
