import { Circle, Color, Slide } from "presenter";

const circles = Array.from({ length: 12 }, (_, i) =>
  Circle({
    x: 320 + i * 290,
    y: 1080,
    radius: 30 + i * 10,
    fillColor: Color(20 * i, 100, 235),
  }),
);

export const slide = Slide({ objects: circles });
