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
          <Heading as="h2">Create any way you want</Heading>
          <p>
            Write code, prompt an AI agent, or use the visual editor.
            Presentations are defined by source files that you can read and edit
            however you like.
          </p>
        </div>
        <div className={styles.cards}>
          <div className={styles.card}>
            <Heading as="h3">Write code</Heading>
            <p>
              Use a text editor to create and edit slides in code. Write
              Markdown files, JavaScript/TypeScript files, or a mix of both.
            </p>
            <div className={styles.actions}>
              <CommandBlock command="npm create presenter" variant="surface" />
              <Link to="/tutorial/start">Get started</Link>
            </div>
          </div>
          <div className={styles.card}>
            <Heading as="h3">Prompt an AI agent</Heading>
            <p>
              Install the Presenter.js skill to teach agents like Claude Code
              and Codex to create and edit presentations.
            </p>
            <div className={styles.actions}>
              <CommandBlock
                command="npx skills add presenter.js.org"
                variant="surface"
              />
              <Link to="/tutorial/tools/agents">Learn more</Link>
            </div>
          </div>
          <div className={`${styles.card} ${styles.editorCard}`}>
            <div>
              <Heading as="h3">Use the visual editor</Heading>
              <p>
                Design slides by moving and animating objects visually. You can
                also edit the code or prompt AI from the visual editor.
              </p>
              <div className={styles.actions}>
                <CommandBlock
                  command="npx presenter-editor"
                  variant="surface"
                />
                <Link to="/tutorial/tools/editor">Explore the editor</Link>
              </div>
            </div>
            <Link
              aria-label="Explore the editor"
              className={styles.editorImage}
              to="/tutorial/tools/editor"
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
