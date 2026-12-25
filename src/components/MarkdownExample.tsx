import { Color } from "presenter";
import {
  defineSlideTheme,
  type MarkdownImage,
  type SlideTheme,
} from "presenter/markdown";
import type { ReactNode } from "react";
import MarkdownDemo from "./MarkdownDemo";

interface MarkdownExampleProps {
  readonly backgroundColor?: Color;
  readonly code: string;
  /** The images that the Markdown uses, by their paths there. */
  readonly images?: Readonly<Record<string, MarkdownImage>>;
  readonly theme?: SlideTheme;
}

/** The slides are small on the page, so their text is larger than usual. */
const DEFAULT_THEME = defineSlideTheme({ text: { fontSize: 150 } });

/** Shows a Markdown file from `src/examples/markdown` next to the slides that it makes. */
export default function MarkdownExample({
  backgroundColor = Color.WHITE,
  code,
  images,
  theme = DEFAULT_THEME,
}: MarkdownExampleProps): ReactNode {
  return (
    <MarkdownDemo
      backgroundColor={backgroundColor}
      code={code}
      images={images}
      theme={theme}
    />
  );
}
