import {
  Animate,
  Anchor,
  Arrow,
  Color,
  defineObject,
  Slide,
  Text,
} from "presenter";

const text = Text("Mercury, Venus, Earth, Mars", {
  x: 1920,
  y: 1300,
  anchor: Anchor.CENTER,
  fontSize: 180,
});

const Pointer = defineObject({
  type: "Pointer",
  defaults: { text, phrase: "" },
  references: ["text"],
  draw: ({ text, phrase }, ctx) => {
    const [box] = ctx.boundsOfPhrase(text, phrase);
    if (box === undefined) return [];
    const x = box.origin.x + box.size.width / 2;
    return [
      Arrow({
        startX: x,
        startY: box.origin.y - 500,
        endX: x,
        endY: box.origin.y - 40,
        width: 30,
        color: Color("#dc2626"),
      }),
    ];
  },
});

export const slide = Slide({
  objects: [text, Pointer({ text, phrase: "Earth" })],
  animations: [Animate(text, { fontSize: 260 }), Animate(text, { y: 1700 })],
});
