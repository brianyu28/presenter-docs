import { Color, Slide } from "presenter";
import { Markdown } from "presenter/markdown";
import PresenterExample from "../components/PresenterExample";

const notes = Markdown(
  `
  # Hello, world!

  This is an example with **bold**, *italic*, and \`code\`.

  - One
  - Two
    - This is a nested item, which is long enough to wrap
  - Three
  `,
  {
    x: 300,
    y: 200,
    width: 3200,
    fontSize: 130,
    lineSpacing: 1.15,
    color: Color.WHITE,
  },
);

const slide = Slide({
  objects: [notes],
});

const code = `
import { Slide } from "presenter";
import { Markdown } from "presenter/markdown";

const notes = Markdown(
  \`
  # Hello, world!

  This is an example with **bold**, *italic*, and \\\`code\\\`.

  - One
  - Two
    - This is a nested item, which is long enough to wrap
  - Three
  \`,
  {
    width: 3200,
    fontSize: 130,
    /* ... additional properties ... */
  },
);

const slide = Slide({
  objects: [notes],
});
`;

export default function MarkdownText() {
  return <PresenterExample code={code} slide={slide} />;
}
