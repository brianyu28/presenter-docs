import { Arrow, Color, Draw, Slide } from "presenter";

const color = Color("#2563eb");
const line = { startX: 700, endX: 3140, width: 24, color };

const arrows = [
  Arrow({ ...line, startY: 440, endY: 440 }),
  Arrow({ ...line, startY: 860, endY: 860, isArrowheadFilled: true }),
  Arrow({ ...line, startY: 1280, endY: 1280, isArrowheadDoubled: true }),
  Arrow({
    ...line,
    startY: 1700,
    endY: 1700,
    arrowheadSize: 180,
    dashLength: 80,
  }),
];

export const slide = Slide({
  objects: arrows,
  animations: [Draw(arrows, { stagger: 200 })],
});
