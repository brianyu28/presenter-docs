import {
  Anchor,
  Animate,
  Circle,
  Color,
  defineObject,
  Slide,
  type SlideObject,
  Text,
} from "presenter";

const mars = Circle({
  x: 900,
  y: 800,
  radius: 300,
  fillColor: Color("#dc2626"),
});

const Caption = defineObject({
  type: "Caption",
  defaults: { planet: mars as SlideObject, text: "" },
  references: ["planet"],
  draw: ({ planet, text }, ctx) => {
    const bounds = ctx.boundsAround(planet);
    if (bounds === null) return [];
    const { origin, size } = bounds;
    return [
      Text(text, {
        x: origin.x + size.width / 2,
        y: origin.y + size.height + 40,
        anchor: Anchor.TOP,
        fontSize: 200,
      }),
    ];
  },
});

export const slide = Slide({
  objects: [mars, Caption({ planet: mars, text: "Mars" })],
  animations: [Animate(mars, { x: 2700, radius: 500 })],
});
