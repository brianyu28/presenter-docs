import { Animate, Slide } from "presenter";
import { Markdown } from "presenter/markdown";

const notes = Markdown(
  `
    ## The Moon

    It goes around Earth every **27 days**.

    - It has _no_ air
    - It's \`384,400 km\` away
  `,
  { x: 400, y: 380, width: 3040, fontSize: 150, paragraphs: 1 },
);

export const slide = Slide({
  objects: [notes],
  animations: [Animate(notes, { paragraphs: null }, 2000)],
});
