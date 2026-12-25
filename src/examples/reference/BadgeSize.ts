import {
  Animate,
  Color,
  defineObject,
  Rectangle,
  Slide,
  Text,
} from "presenter";

const Badge = defineObject({
  type: "Badge",
  defaults: { text: "", x: 0, y: 0, fontSize: 200 },
  draw: ({ text, x, y, fontSize }, ctx) => {
    const padding = fontSize / 2;
    const label = Text(text, {
      x: x + padding,
      y: y + padding / 2,
      fontSize,
      color: Color.WHITE,
    });
    const { width, height } = ctx.measureText(label);
    return [
      Rectangle({
        x,
        y,
        width: width + padding * 2,
        height: height + padding,
        cornerRadius: (height + padding) / 2,
        fillColor: Color("#2563eb"),
      }),
      label,
    ];
  },
});

const badge = Badge({ text: "Third from the Sun", x: 420, y: 880 });

export const slide = Slide({
  objects: [badge],
  animations: [Animate(badge, { fontSize: 300 })],
});
