import { Slide } from "presenter";
import { Markdown } from "presenter/markdown";

const text = Markdown(
  `
  # Mars

  The **fourth** planet from the Sun, with:

  - Two moons
  - The *tallest* volcano
  - Days that are 37 minutes longer than ours
  `,
  { x: 300, y: 300, width: 3240, fontSize: 160 },
);

export const slide = Slide({ objects: [text] });
