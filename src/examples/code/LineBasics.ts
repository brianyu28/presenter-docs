import { Arrow, Color, Draw, Line, Slide } from "presenter";

const line = Line({
  startX: 600,
  startY: 700,
  endX: 3240,
  endY: 700,
  width: 20,
});

const arrow = Arrow({
  startX: 600,
  startY: 1400,
  endX: 3240,
  endY: 1400,
  width: 20,
  color: Color("#dc2626"),
});

export const slide = Slide({
  objects: [line, arrow],
  animations: [Draw([line, arrow], { stagger: 300 })],
});
