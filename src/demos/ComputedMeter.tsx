import {
  Animate,
  Color,
  defineObject,
  Easing,
  Rectangle,
  Slide,
  Text,
} from "presenter";
import PresenterExample from "../components/PresenterExample";

const Meter = defineObject({
  type: "Meter",
  defaults: { value: 0, x: 0, y: 0, width: 1000 },
  draw: ({ value, x, y, width }) => [
    Rectangle({ x, y, width, height: 100, fillColor: Color("#475569") }),
    Rectangle({
      x,
      y,
      width: width * value,
      height: 100,
      fillColor: Color("#34d399"),
    }),
    Text(value, {
      x,
      y: y - 240,
      fontSize: 180,
      color: Color.WHITE,
      format: { style: "percent" },
    }),
  ],
});

const meter = Meter({ value: 0.2, x: 420, y: 1130, width: 3000 });

const slide = Slide({
  objects: [meter],
  animations: [
    Animate(meter, { value: 0.9 }, { duration: 1500, easing: Easing.CUBIC }),
  ],
});

const code = `
import { Animate, defineObject, Rectangle, Slide, Text } from "presenter";

const Meter = defineObject({
  type: "Meter",
  defaults: { value: 0, x: 0, y: 0, width: 1000 },
  draw: ({ value, x, y, width }) => [
    Rectangle({ x, y, width, height: 100, fillColor: gray }),
    Rectangle({ x, y, width: width * value, height: 100, fillColor: green }),
    Text(value, { x, y: y - 240, format: { style: "percent" } }),
  ],
});

const meter = Meter({ value: 0.2, x: 420, y: 1130, width: 3000 });

const slide = Slide({
  objects: [meter],
  animations: [Animate(meter, { value: 0.9 })],
});
`;

export default function ComputedMeter() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
