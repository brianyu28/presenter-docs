import {
  Anchor,
  Circle,
  Color,
  FadeIn,
  Slide,
  Text,
  Variable,
} from "presenter";

const PLANETS = ["Venus", "Earth", "Mars"] as const;
const COLORS = { Venus: "#d97706", Earth: "#2563eb", Mars: "#dc2626" };

// A variable's value can be anything, like one of a few choices
const chosen = Variable<(typeof PLANETS)[number]>("Earth");

const buttons = PLANETS.map((name, i) =>
  Text(name, {
    x: 960 + i * 960,
    y: 1700,
    anchor: Anchor.CENTER,
    fontSize: 160,
    paddingX: 80,
    paddingY: 50,
    cornerRadius: 50,
    backgroundColor: chosen.map((planet) =>
      Color(planet === name ? "#bfdbfe" : "#f1f5f9"),
    ),
    onClick: () => chosen.set(name),
  }),
);

const planet = Circle({
  x: 1920,
  y: 800,
  radius: 500,
  fillColor: chosen.map((name) => Color(COLORS[name])),
});

export const slide = Slide({
  objects: [planet, ...buttons],
  animations: [FadeIn(buttons, { stagger: 100 })],
});
