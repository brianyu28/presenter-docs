import { Anchor, Circle, Color, Slide, Text } from "presenter";

const planets = [
  { name: "Venus", radius: 470, color: "#eab308" },
  { name: "Earth", radius: 500, color: "#2563eb" },
  { name: "Mars", radius: 270, color: "#dc2626" },
];

export const slides = planets.map(({ name, radius, color }) =>
  Slide({
    title: name,
    objects: [
      Circle({ x: 1920, y: 900, radius, fillColor: Color(color) }),
      Text(name, { x: 1920, y: 1700, anchor: Anchor.CENTER, fontSize: 200 }),
    ],
  }),
);
