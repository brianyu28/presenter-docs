import { Color, Slide } from "presenter";
import { Markdown } from "presenter/markdown";

const orange = Color("#c2410c");

const text = Markdown(
  `
  # Mars

  - Two **moons**
  - One very large **volcano**
  `,
  {
    x: 300,
    y: 500,
    fontSize: 180,
    theme: {
      h1: { scale: 2, color: orange },
      strong: { color: orange },
      marker: { color: orange },
      list: { bullets: ["→"] },
    },
  },
);

export const slide = Slide({ objects: [text] });
