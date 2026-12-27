import {
  Anchor,
  Animate,
  Chart,
  Color,
  Rectangle,
  Slide,
  Text,
} from "presenter";
import { defineSlideTheme } from "presenter/markdown";
import type { ReactNode } from "react";
import LivePoll from "../demos/LivePoll";
import ProjectileLauncher from "../demos/ProjectileLauncher";
import { ease } from "../utils/ease";
import styles from "./HomepageFeatures.module.css";
import MarkdownDemo from "./MarkdownDemo";
import PresenterDemo from "./PresenterDemo";

/**
 * Create slide
 */

const createCode = `
# Hello, world!

Define slides in Markdown or JavaScript/TypeScript.

| Slide Type | Purpose                            |
| ---------- | ---------------------------------- |
| Markdown   | Create quickly with simple layouts |
| Code       | Create custom, complex slides      |
`;

const createTheme = defineSlideTheme({
  text: { color: Color.WHITE, fontSize: 120 },
  title: { fontSize: 220 },
});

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
 * Compute slide
 */

const bars = Array.from({ length: 30 }, (_, i) =>
  Rectangle({
    anchor: Anchor.CENTER,
    x: 180 + 120 * i,
    y: 1080,
    width: 70,
    height: 70,
    cornerRadius: 35,
    fillColor: Color(8 * i, 120, 255),
  }),
);

const computeSlide = Slide({
  objects: bars,
  animations: [
    bars.map((bar, i) => {
      const height = 800 + 600 * Math.sin(i / 3);
      return Animate(bar, { height }, { ...ease, delay: 40 * i });
    }),
  ],
});

const computeCode = `
const bars = Array.from({ length: 30 }, (_, i) =>
  Rectangle({
    x: 180 + 120 * i,
    height: 70,
    fillColor: Color(8 * i, 120, 255),
  }),
);

const slide = Slide({
  objects: bars,
  animations: [
    bars.map((bar, i) => {
      const height = 800 + 600 * Math.sin(i / 3);
      return Animate(bar, { height }, { delay: 40 * i });
    }),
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
            Presenter.js lets you create slide presentations with Markdown,
            JavaScript, TypeScript, or a mix of the three. Since presentations
            are code, you can create pixel-perfect designs, version control your
            work, create reusable templates, and programmatically generate
            complex and dynamic content.
          </p>
          <MarkdownDemo code={createCode} theme={createTheme} />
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
          <h2>Compute</h2>
          <p>
            Every slide in Presenter.js is a JavaScript object, so you can
            quickly generate content and animations with functions, loops, and
            other programming constructs.
          </p>
          <PresenterDemo slide={computeSlide} code={computeCode} showControls />
        </div>
        <div className={styles.section}>
          <h2>Interact</h2>
          <p>
            Presentations can define variables that drive how slides look and
            behave. Use them to build interactive content and visualizations.
          </p>
          <ProjectileLauncher />
        </div>
        <div className={styles.section}>
          <h2>Participate</h2>
          <p>
            Audience members can join a presentation from their phones or
            computers to participate in polls, ask questions, and send
            reactions. Integrate audience input into a slide in any way you
            choose.
          </p>
          <LivePoll />
        </div>
      </div>
    </section>
  );
}
