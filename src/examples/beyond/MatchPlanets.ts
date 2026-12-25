import { Anchor, Circle, Color, MatchTransition, Slide, Text } from "presenter";

const sun = Color("#f59e0b");
const earth = Color("#2563eb");

const SolarSystemSlide = Slide({
  objects: [
    Circle({ key: "sun", x: 1100, y: 1080, radius: 500, fillColor: sun }),
    Circle({ key: "earth", x: 2700, y: 980, radius: 120, fillColor: earth }),
    Text("Earth", {
      key: "name",
      x: 2700,
      y: 1240,
      anchor: Anchor.CENTER,
      fontSize: 140,
    }),
  ],
});

const EarthSlide = Slide({
  transition: MatchTransition(),
  objects: [
    Circle({ key: "sun", x: 200, y: 300, radius: 100, fillColor: sun }),
    Circle({ key: "earth", x: 1200, y: 1080, radius: 600, fillColor: earth }),
    Text("Earth", {
      key: "name",
      x: 2050,
      y: 980,
      anchor: Anchor.LEFT,
      fontSize: 300,
    }),
    Text("12,756 km wide", {
      x: 2050,
      y: 1260,
      anchor: Anchor.LEFT,
      fontSize: 150,
    }),
  ],
});

export const slides = [SolarSystemSlide, EarthSlide];
