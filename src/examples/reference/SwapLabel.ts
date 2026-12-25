import { Animate, defineObject, progressBetween, Slide, Text } from "presenter";

const Label = defineObject({
  type: "Label",
  defaults: { name: "", x: 0, y: 0 },
  draw: ({ name, x, y }, ctx) => {
    const props = { x, y, fontSize: 300 };
    const change = ctx.transition("name");
    if (change === null) return [Text(name, props)];
    const { from, to, progress } = change;
    return [
      Text(from, { ...props, opacity: 1 - progressBetween(progress, 0, 0.4) }),
      Text(to, { ...props, opacity: progressBetween(progress, 0.6, 1) }),
    ];
  },
});

const label = Label({ name: "Venus", x: 420, y: 900 });

export const slide = Slide({
  objects: [label],
  animations: [
    Animate(label, { name: "Earth" }, { duration: 1200 }),
    Animate(label, { name: "Mars" }, { duration: 1200 }),
  ],
});
