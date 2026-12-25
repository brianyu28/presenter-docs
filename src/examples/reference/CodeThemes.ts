import { Color, Slide } from "presenter";
import { Code } from "presenter-code";
import { codeLanguage, codeTheme } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";
import githubLightTheme from "shiki/themes/github-light.mjs";

const python = codeLanguage(pythonGrammar);
const light = codeTheme(githubLightTheme, {
  editor: { background: Color("#f1f5f9") },
});
const highlighted = codeTheme({
  recolor: [{ word: "gravity", color: Color("#f59e0b") }],
});

const source = `
def weight(mass, gravity=9.8):
    return mass * gravity
`;

const props = { language: python, x: 420, fontSize: 130 };

const top = Code(source, { ...props, theme: light, y: 420 });
const bottom = Code(source, { ...props, theme: highlighted, y: 1180 });

export const slide = Slide({ objects: [top.group, bottom.group] });
