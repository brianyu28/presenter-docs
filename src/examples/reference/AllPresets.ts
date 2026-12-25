import {
  Circle,
  Color,
  Draw,
  FadeIn,
  FadeOut,
  Hide,
  Show,
  Slide,
  Update,
} from "presenter";

const planet = Circle({
  x: 1920,
  y: 1080,
  radius: 600,
  fillColor: Color("#93c5fd"),
  strokeColor: Color("#1d4ed8"),
  strokeWidth: 40,
});

export const slide = Slide({
  objects: [planet],
  animations: [
    FadeIn(planet),
    FadeOut(planet),
    Show(planet),
    Hide(planet),
    [Update(planet, { opacity: 1, drawn: 0 }), Draw(planet)],
  ],
});
