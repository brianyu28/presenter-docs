import { Color, type Slide } from "presenter";
import type { ReactNode } from "react";
import styles from "./Example.module.css";
import PresenterDemo from "./PresenterDemo";

interface ExampleProps {
  readonly backgroundColor?: Color;
  /** The source of the example's file, which is shown exactly as it is. */
  readonly code: string;
  /** The example's file, which exports a `slide`, or several as `slides`. */
  readonly module: {
    readonly slide?: Slide;
    readonly slides?: readonly Slide[];
  };
}

/** Shows an example from `src/examples`: its code, and then the slides that it makes. */
export default function Example({
  backgroundColor = Color.WHITE,
  code,
  module: { slide, slides },
}: ExampleProps): ReactNode {
  const shown = slide ?? slides ?? [];
  const hasBuilds = "objects" in shown && shown.animations.length > 0;
  const hasSlides = !("objects" in shown) && shown.length > 1;
  return (
    <div className={styles.example}>
      <PresenterDemo code={code} />
      <PresenterDemo
        backgroundColor={backgroundColor}
        showControls={hasBuilds || hasSlides}
        slide={shown}
      />
    </div>
  );
}
