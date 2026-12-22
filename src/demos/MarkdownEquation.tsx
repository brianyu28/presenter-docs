import MarkdownDemo from "../components/MarkdownDemo";

const code = String.raw`
# Quadratic Formula

$$ ax^2 + bx + c = 0 $$

<!-- change -->

$$ x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} $$
`;

export default function MarkdownEquation() {
  return <MarkdownDemo code={code} showControls />;
}
