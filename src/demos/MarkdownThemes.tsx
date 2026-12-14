import { Color, FontWeight, Slide } from "presenter";
import { Markdown, type PartialMarkdownTheme } from "presenter/markdown";
import PresenterExample from "../components/PresenterExample";

const theme: PartialMarkdownTheme = {
  h1: { scale: 1.5, color: Color("#60a5fa"), fontWeight: FontWeight.MEDIUM },
  strong: { color: Color("#fbbf24") },
  list: { bullets: ["→"], indent: 1.5 },
  marker: { color: Color("#60a5fa") },
};

const notes = Markdown(
  `
  # Hello, world!

  This is an **example**.

  - One
  - Two
  - Three
  `,
  {
    x: 300,
    y: 300,
    width: 3200,
    fontSize: 180,
    color: Color.WHITE,
    theme,
  },
);

const slide = Slide({
  objects: [notes],
});

const code = `
import { Color, FontWeight, Slide } from "presenter";
import { Markdown, type PartialMarkdownTheme } from "presenter/markdown";

const theme: PartialMarkdownTheme = {
  h1: { scale: 1.5, color: Color("#60a5fa"), fontWeight: FontWeight.MEDIUM },
  strong: { color: Color("#fbbf24") },
  list: { bullets: ["→"], indent: 1.5 },
  marker: { color: Color("#60a5fa") },
};

const notes = Markdown(
  \`
  # Hello, world!

  This is an **example**.

  - One
  - Two
  - Three
  \`,
  {
    theme,
    /* ... additional properties ... */
  },
);

const slide = Slide({
  objects: [notes],
});
`;

export default function MarkdownThemes() {
  return <PresenterExample code={code} slide={slide} />;
}
