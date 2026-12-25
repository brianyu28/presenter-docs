import { Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

const source = `
planets = ["Venus", "Earth"]

for planet in planets:
    print(planet)
`;

const code = Code(source, {
  language: python,
  hidden: true,
  cols: 38,
  lines: 5,
  x: 240,
  y: 560,
  fontSize: 140,
});

export const slide = Slide({
  objects: [code.group],
  animations: [
    code.write({ msPerChar: 15 }),
    code.insert(', "Mars"', { after: '"Earth"' }),
    code.replace("print(planet)", "print(planet.upper())"),
    code.insert("planets.sort()", { afterLine: 1 }),
    code.move('"Venus", ', { before: '"Mars"' }),
  ],
});
