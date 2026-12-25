import {
  Anchor,
  Circle,
  Color,
  FadeIn,
  Group,
  Rectangle,
  Slide,
  Text,
} from "presenter";

const PlanetCard = (name: string, color: string, x: number) =>
  Group(
    [
      Rectangle({
        width: 900,
        height: 1200,
        cornerRadius: 80,
        fillColor: Color("#f1f5f9"),
      }),
      Circle({ x: 450, y: 480, radius: 260, fillColor: Color(color) }),
      Text(name, { x: 450, y: 980, anchor: Anchor.CENTER, fontSize: 150 }),
    ],
    { x, y: 1080, width: 900, height: 1200, anchor: Anchor.CENTER },
  );

const cards = [
  PlanetCard("Venus", "#eab308", 820),
  PlanetCard("Earth", "#2563eb", 1920),
  PlanetCard("Mars", "#dc2626", 3020),
];

export const slide = Slide({
  objects: cards,
  animations: [FadeIn(cards, { stagger: 200 })],
});
