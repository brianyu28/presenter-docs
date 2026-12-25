import { Anchor, Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

const loop = `
squares = []
for n in range(10):
    squares.append(n * n)
`;

const comprehension = `
squares = [n * n for n in range(10)]
`;

const code = Code(loop, {
  language: python,
  fit: [comprehension],
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  fontSize: 130,
});

export const slide = Slide({
  objects: [code.group],
  animations: [code.to(comprehension, { transition: "morph" })],
});
