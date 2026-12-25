import { Code } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import { defineSlideTheme } from "presenter/markdown";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

/** Highlights Python, which Presenter.js's Vite plugin does in presentations. */
export const pythonTheme = defineSlideTheme({
  text: { fontSize: 150 },
  Code: (source, props) => Code(source, { ...props, language: python }),
});
