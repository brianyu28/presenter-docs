import { Color, Rectangle, Text } from "presenter";
import { defineSlideTheme } from "presenter/markdown";
import MarkdownDemo from "../components/MarkdownDemo";

const theme = defineSlideTheme({
  text: { color: Color.WHITE },
  layouts: {
    quote: ({ options, regions }) => ({
      objects: [
        Rectangle({
          x: 400,
          y: 700,
          width: 16,
          height: 640,
          fillColor: Color("#60a5fa"),
        }),
        regions.main({ x: 520, y: 700, width: 2900, fontSize: 160 }),
        Text(options["author"] ?? "", {
          x: 520,
          y: 1220,
          fontSize: 120,
          color: Color("#9ca3af"),
        }),
      ],
    }),
  },
});

const code = `
---
layout: quote
author: Isaac Newton
---

If I have seen further, it is by standing on the shoulders of giants.
`;

export default function MarkdownCustomLayout() {
  return <MarkdownDemo code={code} theme={theme} />;
}
