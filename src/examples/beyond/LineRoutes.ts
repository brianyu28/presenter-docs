import { Arrow, Circle, Color, Draw, LineRoute, Slide } from "presenter";

const examples = [LineRoute.STRAIGHT, LineRoute.ELBOW, LineRoute.CURVED].map(
  (route, i) => {
    const from = Circle({ x: 400 + i * 1220, y: 500, radius: 130 });
    const to = Circle({
      x: 1000 + i * 1220,
      y: 1660,
      radius: 130,
      fillColor: Color("#2563eb"),
    });
    const arrow = Arrow({ from, to, route, gap: 40, width: 20 });
    return { from, to, arrow };
  },
);

export const slide = Slide({
  objects: examples.flatMap(({ from, to, arrow }) => [from, to, arrow]),
  animations: [Draw(examples.map(({ arrow }) => arrow))],
});
