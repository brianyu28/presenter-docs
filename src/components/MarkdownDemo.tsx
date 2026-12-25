import { Color } from "presenter";
import { Equation } from "presenter/equation";
import {
  createMarkdownSlides,
  defineSlideTheme,
  type MarkdownImage,
  type SlideTheme,
} from "presenter/markdown";
import { useMemo, type ReactNode } from "react";
import PresenterDemo from "./PresenterDemo";

interface MarkdownDemoProps {
  readonly backgroundColor?: Color;
  readonly code: string;
  /** The images that the Markdown uses, by their paths there. */
  readonly images?: Readonly<Record<string, MarkdownImage>>;
  /** By default, there are buttons if there's anything to move to. */
  readonly showControls?: boolean;
  readonly theme?: SlideTheme;
}

/** The slides are small on the page, so their text is larger than usual. */
const DEFAULT_THEME = defineSlideTheme({
  text: { color: Color.WHITE, fontSize: 150 },
});

/** Shows Markdown next to the slides that it makes. */
export default function MarkdownDemo({
  backgroundColor,
  code,
  images,
  showControls,
  theme = DEFAULT_THEME,
}: MarkdownDemoProps): ReactNode {
  const slides = useMemo(
    () => createMarkdownSlides(code, { Equation, images, theme }),
    [code, images, theme],
  );
  return (
    <div style={{ marginBottom: "1em" }}>
      <PresenterDemo
        backgroundColor={backgroundColor}
        code={code}
        codeLanguage="markdown"
        showControls={
          showControls ??
          (slides.length > 1 ||
            slides.some(({ animations }) => animations.length > 0))
        }
        slide={slides}
      />
    </div>
  );
}
