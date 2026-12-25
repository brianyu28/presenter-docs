import {
  Anchor,
  Animate,
  Circle,
  Color,
  FadeIn,
  FadeOut,
  Slide,
  Spotlight,
} from "presenter";

const planets = ["#eab308", "#2563eb", "#dc2626"].map((color, i) =>
  Circle({
    x: 820 + i * 1100,
    y: 1080,
    radius: 360,
    fillColor: Color(color),
  }),
);

const spotlight = Spotlight({
  x: 820,
  y: 1080,
  width: 900,
  height: 900,
  anchor: Anchor.CENTER,
  cornerRadius: 100,
});

export const slide = Slide({
  objects: [...planets, spotlight],
  animations: [
    FadeIn(spotlight),
    Animate(spotlight, { x: 1920 }),
    Animate(spotlight, { x: 3020 }),
    FadeOut(spotlight),
  ],
});
