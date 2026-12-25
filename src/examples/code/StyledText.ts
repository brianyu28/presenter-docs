import { Color, FontWeight, Slide, Text, TextUnit } from "presenter";

const redPlanet = TextUnit("red planet", {
  color: Color("#dc2626"),
  fontWeight: FontWeight.BOLD,
});

const text = Text(
  [["Mars is called the ", redPlanet, "."], ["Its soil is full of rust."]],
  { x: 240, y: 800, fontSize: 200, lineSpacing: 1.4 },
);

export const slide = Slide({ objects: [text] });
