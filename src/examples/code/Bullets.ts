import { Animate, Slide, Text, TextParagraph } from "presenter";

const planets = ["Mercury", "Venus", "Earth", "Mars"];

const list = Text(
  planets.map((planet) =>
    TextParagraph(planet, { marker: "•", indent: 160, spaceBefore: 80 }),
  ),
  { x: 400, y: 400, fontSize: 200, paragraphs: 0 },
);

export const slide = Slide({
  objects: [list],
  animations: [
    Animate(list, { paragraphs: 1 }),
    Animate(list, { paragraphs: 2 }),
    Animate(list, { paragraphs: 4 }),
  ],
});
