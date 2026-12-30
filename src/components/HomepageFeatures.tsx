import visitorsCode from "!!raw-loader!@site/src/examples/homepage/Visitors.ts";
import waveCode from "!!raw-loader!@site/src/examples/homepage/Wave.ts";
import { Color } from "presenter";
import { defineSlideTheme } from "presenter/markdown";
import type { ReactNode } from "react";
import LivePoll from "../demos/LivePoll";
import ProjectileLauncher from "../demos/ProjectileLauncher";
import { slide as visitorsSlide } from "../examples/homepage/Visitors";
import { slide as waveSlide } from "../examples/homepage/Wave";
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

const animateCode = `
const data = { Mon: 60, Tue: 90, Wed: 50 };
const thu = { data: { ...data, Thu: 140 } };
const fri = { data: { ...thu.data, Fri: 210 } };
const total = Text(200, { format: { suffix: " visitors" } });
const chart = Chart({ data });

const slide = Slide({
  objects: [total, chart],
  animations: [
    [Animate(total, { value: 340 }), Animate(chart, thu)],
    [Animate(total, { value: 550 }), Animate(chart, fri)],
  ],
});
`;

/**
 * Compute slide
 */

const computeCode = `
const bars = Array.from({ length: 30 }, (_, i) =>
  Rectangle({
    x: 180 + 120 * i,
    height: 70,
    fillColor: Color(8 * i, 120, 255),
  }),
);

const grow = bars.map((bar, i) => {
  const height = 800 + 600 * Math.sin(i / 3);
  return Animate(bar, { height }, { delay: 40 * i });
});

const slide = Slide({ objects: bars, animations: [grow] });
`;

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.section}>
          <h2>Create</h2>
          <p>
            Presenter.js is a free, open-source presentation tool for creating
            slide presentations with Markdown, JavaScript, or TypeScript. Since
            presentations are code, you can create precise designs and
            animations, version control your work, create reusable templates,
            and programmatically generate complex and dynamic content.
          </p>
          <MarkdownDemo code={createCode} theme={createTheme} />
        </div>
        <div className={styles.section}>
          <h2>Animate</h2>
          <p>
            Presenter.js makes it easy to create beautiful animations. Every
            object on a slide can be animated, and you can precisely control how
            and when object properties change.
          </p>
          <PresenterDemo
            slide={visitorsSlide}
            code={animateCode}
            fullCode={visitorsCode}
            showControls
          />
        </div>
        <div className={styles.section}>
          <h2>Compute</h2>
          <p>
            Every slide in Presenter.js is a JavaScript object, so you can
            quickly generate content and animations with functions, loops, and
            other programming constructs.
          </p>
          <PresenterDemo
            slide={waveSlide}
            code={computeCode}
            fullCode={waveCode}
            showControls
          />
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
