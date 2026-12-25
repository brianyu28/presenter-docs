import {
  Animate,
  Color,
  defineObject,
  Rectangle,
  Slide,
  Text,
} from "presenter";

const title = Text("Hello!", { x: 400, y: 800, fontSize: 300 });

const Underline = defineObject({
  type: "Underline",
  defaults: { text: title },
  references: ["text"],
  draw: ({ text }, ctx) => {
    const bounds = ctx.boundsOf(text);
    if (bounds === null) return [];
    const { origin, size } = bounds;
    return [
      Rectangle({
        x: origin.x,
        y: origin.y + size.height + 20,
        width: size.width,
        height: 24,
        fillColor: Color("#dc2626"),
      }),
    ];
  },
});

export const slide = Slide({
  objects: [title, Underline({ text: title })],
  animations: [Animate(title, { x: 1800, fontSize: 480 })],
});
