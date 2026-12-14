import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import type { ReactNode } from "react";

import CommandBlock from "./CommandBlock";
import EditorScreenshot from "./EditorScreenshot";
import styles from "./HomepageWorkflows.module.css";

export default function HomepageWorkflows(): ReactNode {
  return (
    <section className={styles.workflows}>
      <div className="container">
        <div className={styles.header}>
          <Heading as="h2">Work the way you want</Heading>
          <p>
            Write code, prompt an AI agent, or use the visual editor. They all
            work on the same source files, so you can switch between them at any
            time.
          </p>
        </div>
        <div className={styles.cards}>
          <div className={styles.card}>
            <Heading as="h3">Write code</Heading>
            <p>
              Use your favorite code editor to create and edit slides
              programmatically.
            </p>
            <div className={styles.actions}>
              <CommandBlock command="npm create presenter" variant="surface" />
              <Link to="/docs/start">Get started</Link>
            </div>
          </div>
          <div className={styles.card}>
            <Heading as="h3">Prompt an AI agent</Heading>
            <p>
              Install the Presenter.js skill to teach agents like Claude Code
              and Codex how to create and edit presentations.
            </p>
            <div className={styles.actions}>
              <CommandBlock
                command="npx skills add presenter.js.org"
                variant="surface"
              />
              <Link to="/docs/agents">Learn about the skill</Link>
            </div>
          </div>
          <div className={`${styles.card} ${styles.editorCard}`}>
            <div>
              <Heading as="h3">Use the visual editor</Heading>
              <p>
                Design slides by dragging, resizing, and animating objects
                directly. You can also edit the code or prompt AI from the
                visual editor.
              </p>
              <div className={styles.actions}>
                <CommandBlock
                  command="npx presenter-editor"
                  variant="surface"
                />
                <Link to="/docs/editor">Explore the editor</Link>
              </div>
            </div>
            <Link
              aria-label="Explore the editor"
              className={styles.editorImage}
              to="/docs/editor"
            >
              <EditorScreenshot
                name="overview"
                alt="The visual editor, showing a slide with its animations and the properties of the selected object."
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
