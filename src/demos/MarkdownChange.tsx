import { Color } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import { defineSlideTheme } from "presenter/markdown";
import pythonGrammar from "shiki/langs/python.mjs";
import MarkdownDemo from "../components/MarkdownDemo";

const python = codeLanguage(pythonGrammar);

const code = `
# Changing Code

\`\`\`python
def greet():
    print("Hello!")
\`\`\`

<!-- change -->

\`\`\`python
def greet(name):
    print(f"Hello, {name}!")
\`\`\`
`;

const theme = defineSlideTheme({
  text: { color: Color.WHITE, fontSize: 150 },
  // Presenter.js's Vite plugin highlights code, but this site doesn't use it
  Code: (source, props) => Code(source, { ...props, language: python }),
});

export default function MarkdownChange() {
  return <MarkdownDemo code={code} showControls theme={theme} />;
}
