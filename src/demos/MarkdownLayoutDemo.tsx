import MarkdownDemo from "../components/MarkdownDemo";

const EXAMPLES = {
  default: `
# Planets

The four closest to the sun:

- Mercury
- Venus
- Earth
- Mars
`,
  title: `
---
layout: title
---

# The Solar System

An introduction
`,
  section: `
---
layout: section
---

# Part 1

The inner planets
`,
  "two-columns": `
---
layout: two-columns
---

# Planets

**Inner**

- Mercury
- Venus

::right::

**Outer**

- Jupiter
- Saturn
`,
  image: `
---
layout: image
---

# The Visual Editor

![The visual editor](./editor.webp)
`,
  blank: `
---
layout: blank
---

Only what's written here is on the slide.
`,
} as const;

const IMAGES = {
  "./editor.webp": {
    url: "/img/editor/overview-light.webp",
    width: 2880,
    height: 1720,
  },
};

interface MarkdownLayoutDemoProps {
  readonly layout: keyof typeof EXAMPLES;
}

export default function MarkdownLayoutDemo({
  layout,
}: MarkdownLayoutDemoProps) {
  return <MarkdownDemo code={EXAMPLES[layout]} images={IMAGES} />;
}
