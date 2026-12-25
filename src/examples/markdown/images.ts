import type { MarkdownImage } from "presenter/markdown";

/** The images in examples, by their paths. Presenter.js's Vite plugin finds these in presentations. */
export const IMAGES: Readonly<Record<string, MarkdownImage>> = {
  "/planets.svg": {
    url: "/img/tutorial/solar-system.svg",
    width: 1600,
    height: 700,
  },
};
