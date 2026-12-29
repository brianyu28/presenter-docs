import { Animate, Circle, Color, Line, LineRoute, Slide } from "presenter";

const points = [
  { x: 1200, y: 600 },
  { x: 1920, y: 1500 },
  { x: 2640, y: 600 },
];

const route = Line({
  startX: 480,
  startY: 1500,
  points,
  endX: 3360,
  endY: 1500,
  width: 24,
});

export const slide = Slide({
  objects: [
    route,
    ...points.map((point) =>
      Circle({ ...point, radius: 50, fillColor: Color("#dc2626") }),
    ),
  ],
  animations: [
    Animate(route, { cornerRadius: 200 }),
    Animate(route, { route: LineRoute.CURVED }),
  ],
});
