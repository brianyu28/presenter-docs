import MarkdownDemo from "../components/MarkdownDemo";

const code = `
---
builds: items
---

# Planets

- Mercury
- Venus
- Earth
`;

export default function MarkdownItems() {
  return <MarkdownDemo code={code} showControls />;
}
