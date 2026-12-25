import { Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import typescriptGrammar from "shiki/langs/typescript.mjs";

const typescript = codeLanguage(typescriptGrammar);

const source = `
function orbit(angle: number, distance: number) {
  const x = distance * Math.cos(angle);
  const y = distance * Math.sin(angle);
  return { x, y };
}
`;

const code = Code(source, {
  language: typescript,
  lineNumbers: true,
  window: { title: "orbit.ts" },
  x: 240,
  y: 520,
  fontSize: 104,
});

export const slide = Slide({
  objects: [code.group],
  animations: [
    code.focus({ lines: [2, 3] }),
    code.focus("return { x, y };"),
    code.focus([
      { text: "distance", nth: 2 },
      { text: "distance", nth: 3 },
    ]),
    code.focus({ from: "function", to: "{" }, { shape: "box", dim: 0.2 }),
    code.unfocus(),
  ],
});
