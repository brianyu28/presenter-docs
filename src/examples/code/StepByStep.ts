import {
  Anchor,
  Arrow,
  Circle,
  Color,
  Draw,
  FadeIn,
  Sequence,
  Slide,
  Text,
} from "presenter";

const sun = Circle({
  x: 700,
  y: 1080,
  radius: 420,
  fillColor: Color("#f59e0b"),
});

const earth = Circle({
  x: 3100,
  y: 1080,
  radius: 200,
  fillColor: Color("#2563eb"),
});

const light = Arrow({ from: sun, to: earth, gap: 60, width: 20 });

const label = Text("8 minutes", {
  x: 2000,
  y: 960,
  anchor: Anchor.BOTTOM,
  fontSize: 180,
});

export const slide = Slide({
  objects: [sun, earth, light, label],
  animations: [Sequence([FadeIn(earth), Draw(light), FadeIn(label)])],
});
