import MarkdownDemo from "../components/MarkdownDemo";

const code = `
# Planets

- Mercury
- Venus

<!-- pause -->

- Earth

<!-- pause -->

The rest are farther from the sun.
`;

export default function MarkdownBuilds() {
  return <MarkdownDemo code={code} showControls />;
}
