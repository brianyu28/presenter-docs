import { Animate, Color, Polygon, Position, Slide } from "presenter";

/** Points around a circle, starting from the top */
const getPoints = (count: number, radius: (i: number) => number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (2 * Math.PI * i) / count - Math.PI / 2;
    return Position({
      x: 1920 + radius(i) * Math.cos(angle),
      y: 1080 + radius(i) * Math.sin(angle),
    });
  });

const star = Polygon({
  points: getPoints(10, (i) => (i % 2 === 0 ? 800 : 330)),
  fillColor: Color("#f59e0b"),
});

export const slide = Slide({
  objects: [star],
  animations: [Animate(star, { fillColor: Color("#dc2626") })],
});
