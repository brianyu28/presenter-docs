import { Circle, Color, FadeIn, Slide } from "presenter";

const colors = ["#9ca3af", "#eab308", "#2563eb", "#dc2626"];

const planets = colors.map((color, i) =>
  Circle({
    x: 720 + i * 800,
    y: 1080,
    radius: 300,
    fillColor: Color(color),
  }),
);

export const slide = Slide({
  objects: planets,
  animations: [FadeIn(planets, { stagger: 200 })],
});
