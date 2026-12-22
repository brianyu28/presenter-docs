import { Anchor, Animate, Chart, Circle, Color, Slide, Text } from "presenter";
import type { ReactNode } from "react";
import { ease } from "../utils/ease";
import { position } from "../utils/size";
import styles from "./HomepageFeatures.module.css";
import PresenterDemo from "./PresenterDemo";

/**
 * Create slide
 */

const hello = Text("Hello, world!", {
  anchor: Anchor.CENTER,
  color: Color.WHITE,
  fontSize: 300,
  ...position(0.5, 0.5),
});

const createSlide = Slide({
  objects: [hello],
});

const createCode = `
const hello = Text("Hello, world!", {
  anchor: Anchor.CENTER,
  color: Color.WHITE,
  fontSize: 300,
  ...position(0.5, 0.5),
});

const slide = Slide({
  objects: [hello],
});
`;

/**
 * Animation slide
 */

const total = Text(200, {
  format: { suffix: " visitors" },
  x: 360,
  y: 260,
  fontSize: 280,
  color: Color.WHITE,
});

const chart = Chart({
  data: { Mon: 60, Tue: 90, Wed: 50 },
  x: 360,
  y: 760,
  width: 3120,
  height: 1160,
  fontSize: 100,
  color: Color.WHITE,
});

const week = { Mon: 210, Tue: 260, Wed: 340 };

const animateSlide = Slide({
  objects: [total, chart],
  animations: [
    [
      Animate(total, { value: 810 }, ease),
      Animate(chart, { data: week }, ease),
    ],
    [
      Animate(total, { value: 1200 }, ease),
      Animate(chart, { data: { ...week, Thu: 390 } }, ease),
    ],
  ],
});

const animateCode = `
const total = Text(200, { format: { suffix: " visitors" } });
const chart = Chart({ data: { Mon: 60, Tue: 90, Wed: 50 } });
const week = { Mon: 210, Tue: 260, Wed: 340 };

const slide = Slide({
  objects: [total, chart],
  animations: [
    [
      Animate(total, { value: 810 }),
      Animate(chart, { data: week }),
    ],
    [
      Animate(total, { value: 1200 }),
      Animate(chart, { data: { ...week, Thu: 390 } }),
    ],
  ],
});
`;

/**
 * Coding slide
 */

const rings = Array.from({ length: 10 }, (_, i) =>
  Circle({
    ...position(0.5, 0.5),
    radius: 90 * (i + 1),
    strokeColor: Color(25 * i, 120, 255),
    strokeWidth: 50,
    fillColor: Color.TRANSPARENT,
    drawn: 0.1,
  }),
);

const codingSlide = Slide({
  objects: rings,
  animations: [
    rings.map((ring, i) =>
      Animate(ring, { drawn: 1 }, { ...ease, delay: 100 * i }),
    ),
  ],
});

const codingCode = `
const rings = Array.from({ length: 10 }, (_, i) =>
  Circle({
    radius: 90 * (i + 1),
    strokeColor: Color(25 * i, 120, 255),
    drawn: 0.1,
    /* ... additional properties ... */
  }),
);

const slide = Slide({
  objects: rings,
  animations: [
    rings.map((ring, i) =>
      Animate(ring, { drawn: 1 }, { delay: 100 * i }),
    ),
  ],
});
`;

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.section}>
          <h2>Create</h2>
          <p>
            Presenter.js enables you to write JavaScript or TypeScript code to
            create slide presentations. Each presentation is just code, so you
            can create pixel-perfect designs, version control your work, create
            reusable slide components, and programmatically generate complex and
            dynamic content.
          </p>
          <PresenterDemo slide={createSlide} code={createCode} />
        </div>
        <div className={styles.section}>
          <h2>Animate</h2>
          <p>
            Presenter.js makes it easy to create beautiful animations. Animate
            any object property and chain animations together.
          </p>
          <PresenterDemo slide={animateSlide} code={animateCode} showControls />
        </div>
        <div className={styles.section}>
          <h2>Code</h2>
          <p>
            Every slide in Presenter.js is a JavaScript object, so you can
            quickly generate content and animations with functions, loops, and
            other programming constructs.
          </p>
          <PresenterDemo slide={codingSlide} code={codingCode} showControls />
        </div>
      </div>
    </section>
  );
}
