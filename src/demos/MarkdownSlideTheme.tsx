import { Color } from "presenter";
import { defineSlideTheme } from "presenter/markdown";
import MarkdownDemo from "../components/MarkdownDemo";

const theme = defineSlideTheme({
  text: { color: Color("#1e293b"), fontFamily: "Georgia", fontSize: 150 },
  title: { color: Color("#b45309") },
  markdown: {
    marker: { color: Color("#b45309") },
    strong: { color: Color("#b45309") },
  },
});

const code = `
# Planets

The **inner** planets are:

- Mercury
- Venus
- Earth
- Mars
`;

export default function MarkdownSlideTheme() {
  return (
    <MarkdownDemo
      backgroundColor={Color("#fef3c7")}
      code={code}
      theme={theme}
    />
  );
}
