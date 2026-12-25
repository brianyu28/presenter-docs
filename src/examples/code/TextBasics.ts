import { Color, FontWeight, Slide, Text } from "presenter";

const title = Text("The Solar System", {
  x: 240,
  y: 240,
  fontSize: 280,
  fontWeight: FontWeight.BOLD,
});

const subtitle = Text("A tour of the planets", {
  x: 240,
  y: 620,
  fontSize: 160,
  fontFamily: "Georgia, serif",
  color: Color("#6b7280"),
});

export const slide = Slide({ objects: [title, subtitle] });
