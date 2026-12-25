import { Anchor, Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

const before = `
def greet(planet):
    print("Hello, " + planet)

greet("Mars")
`;

const after = `
def greet(planet):
    message = f"Hello, {planet}!"
    print(message)

greet("Mars")
`;

const code = Code(before, {
  language: python,
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 130,
});

export const slide = Slide({
  objects: [code.group],
  animations: [
    code.to(after),
    code.focus("{planet}"),
    code.focus({ lines: [2, 3] }),
    code.unfocus(),
  ],
});
