import {
  Color,
  Group,
  MatchTransition,
  Rectangle,
  Slide,
  Text,
} from "presenter";

/** A card with a planet's name, whose size can be different on each slide */
const Card = (name: string, color: string, props: Partial<Group>) =>
  Group(
    [
      Rectangle({
        key: "box",
        width: 1000,
        height: 600,
        cornerRadius: 60,
        fillColor: Color(color),
      }),
      Text(name, {
        key: "name",
        x: 100,
        y: 100,
        fontSize: 160,
        color: Color.WHITE,
      }),
    ],
    { key: name, ...props },
  );

const PlanetsSlide = Slide({
  objects: [
    Card("Venus", "#d97706", { x: 740, y: 780 }),
    Card("Mars", "#dc2626", { x: 2100, y: 780 }),
  ],
});

const MarsSlide = Slide({
  transition: MatchTransition({ duration: 800 }),
  objects: [Card("Mars", "#dc2626", { x: 420, y: 180, scale: 3 })],
});

export const slides = [PlanetsSlide, MarsSlide];
