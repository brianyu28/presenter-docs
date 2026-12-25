import {
  Animate,
  Color,
  defineObject,
  Rectangle,
  Slide,
  Text,
} from "presenter";

const Meter = defineObject({
  type: "Meter",
  defaults: { value: 0, x: 0, y: 0, width: 1000 },
  draw: ({ value, x, y, width }) => [
    Rectangle({ x, y, width, height: 100, fillColor: Color("#e2e8f0") }),
    Rectangle({
      x,
      y,
      width: width * value,
      height: 100,
      fillColor: Color("#16a34a"),
    }),
    Text(value, { x, y: y - 260, fontSize: 180, format: { style: "percent" } }),
  ],
});

const meter = Meter({ value: 0.2, x: 420, y: 1130, width: 3000 });

export const slide = Slide({
  objects: [meter],
  animations: [Animate(meter, { value: 0.9 })],
});
