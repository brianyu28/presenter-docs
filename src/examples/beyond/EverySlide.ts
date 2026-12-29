import {
  Anchor,
  Circle,
  Color,
  Presentation,
  Rectangle,
  Slide,
  Text,
} from "presenter";

const slides = ["#eab308", "#2563eb", "#dc2626"].map((color) =>
  Slide({
    objects: [
      Circle({ x: 1920, y: 1080, radius: 500, fillColor: Color(color) }),
    ],
  }),
);

export const presentation = Presentation({
  title: "Planets",
  background: [
    Rectangle({
      y: 1760,
      width: 3840,
      height: 400,
      fillColor: Color("#e2e8f0"),
    }),
  ],
  foreground: ({ slideNumber, slideCount }) => [
    Text(`${slideNumber} / ${slideCount}`, {
      x: 3640,
      y: 1960,
      anchor: Anchor.RIGHT,
      fontSize: 140,
    }),
  ],
  slides,
});
