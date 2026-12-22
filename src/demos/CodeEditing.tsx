import { Anchor, Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";
import PresenterExample from "../components/PresenterExample";
import { position } from "../utils/size";

const python = codeLanguage(pythonGrammar);

const before = `
def greet(name):
    print("Hello, " + name)

greet("Ada")
`;

const after = `
def greet(name):
    message = f"Hello, {name}!"
    print(message)

greet("Ada")
`;

const greeting = Code(before, {
  language: python,
  anchor: Anchor.CENTER,
  ...position(0.5, 0.5),
  fontSize: 140,
  fit: [after],
});

const slide = Slide({
  objects: [greeting.group],
  animations: [
    greeting.to(after),
    greeting.focus("{name}"),
    greeting.focus({ lines: [2, 3] }),
    greeting.unfocus(),
  ],
});

const code = `
import { Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

const before = \`
def greet(name):
    print("Hello, " + name)

greet("Ada")
\`;

const after = \`
def greet(name):
    message = f"Hello, {name}!"
    print(message)

greet("Ada")
\`;

const greeting = Code(before, {
  language: python,
  fit: [after],
  /* ... additional properties ... */
});

const slide = Slide({
  objects: [greeting.group],
  animations: [
    greeting.to(after),
    greeting.focus("{name}"),
    greeting.focus({ lines: [2, 3] }),
    greeting.unfocus(),
  ],
});
`;

export default function CodeEditing() {
  return <PresenterExample code={code} slide={slide} showControls />;
}
