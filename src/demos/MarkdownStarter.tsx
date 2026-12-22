import { Color } from "presenter";
import { defineSlideTheme } from "presenter/markdown";
import MarkdownDemo from "../components/MarkdownDemo";

const code = `
---
layout: title
---

# My Presentation

A presentation with Presenter.js

---

# Getting started

- Edit \`src/slides.md\` to change these slides
- Start a new slide with a line of \`---\`
`;

const theme = defineSlideTheme({ text: { color: Color.BLACK } });

export default function MarkdownStarter() {
  return (
    <MarkdownDemo
      backgroundColor={Color.WHITE}
      code={code}
      showControls
      theme={theme}
    />
  );
}
