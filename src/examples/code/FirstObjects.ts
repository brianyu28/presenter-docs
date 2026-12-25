import { Circle, Color, Slide, Text } from "presenter";

const sun = Circle({
  x: 1920,
  y: 1080,
  radius: 600,
  fillColor: Color("#f59e0b"),
});

const label = Text("The Sun", { x: 200, y: 200, fontSize: 200 });

export const slide = Slide({ objects: [sun, label] });
