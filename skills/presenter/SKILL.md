---
name: presenter
description: Create, edit, animate, review, and export slide presentations built with Presenter.js, the `presenter` npm package. Use when the user asks for a Presenter.js presentation or deck, wants slides or animated diagrams written as TypeScript or Markdown, or is working in a project that depends on `presenter`.
---

# Presenter.js

A presentation is a TypeScript project: a list of slides, each with objects and animations, drawn to a canvas at exact pixel coordinates. Little is laid out automatically, so always render slides and look at them before saying they're done.

This skill covers up to **0.18.2**, the latest version. In an existing project, run `npm ls presenter`. If it's older, features marked with a later version won't work, and the types in `node_modules/presenter/dist` show what does. Don't upgrade without asking, since it can change how slides look. Those types are also the best source for exact property names and defaults.

## Workflow

1. **Set up.** For a new presentation, run `npm create presenter my-talk` (it asks nothing if given a name), then `npm install skia-canvas` in it, for checking slides and exporting. Set the `title` in `src/presentation.ts` and `index.html`, and replace the sample slide. If the user wants slides in Markdown, add `-- --markdown` and see [text.md](references/text.md#markdown-slides). In an existing project, read the theme, `size.ts`, and a few slides, and follow their conventions and package manager.
2. **Plan.** List each slide's one point and its builds. For a whole deck, share the outline first if the direction is uncertain. Read [design.md](references/design.md) before designing.
3. **Write.** One file per slide in `src/slides/`, each added to `src/presentation.ts`. Keep colors, fonts, and text styles in `src/theme.ts`.
4. **Type check** with `npx tsc --noEmit`, and run `npx presenter check` (0.18.0+), which finds likely mistakes, like missing images and text that goes off the slide.
5. **Render and look.** See [Checking slides](#checking-slides). Fix, then render again.
6. **Export** if asked. See [exporting.md](references/exporting.md).
7. **Hand off.** Tell the user to run `npm run serve` and open `http://localhost:8080`. `npm run editor` (or `npx presenter-editor`) opens a visual editor that saves to the same source files.

Images and other files go in `public/`, and are referred to as `/photo.png`.

## A complete slide

```typescript
import { Anchor, Animate, Color, FadeIn, FontWeight, Rectangle, Slide, Text } from "presenter";
import { scaleX, scaleY } from "../size";

const title = Text("Response time fell by half", {
  x: 240,
  y: 200,
  fontSize: 200,
  fontWeight: FontWeight.BOLD,
});

const bar = Rectangle({
  x: 240,
  y: scaleY(0.5),
  width: scaleX(0.8),
  height: 240,
  fillColor: Color("#2563eb"),
  description: "Response time, which shrinks from 800 ms to 400 ms.",
});

const label = Text("400 ms", {
  x: bar.x + scaleX(0.4) + 60,
  y: bar.y + bar.height / 2,
  anchor: Anchor.LEFT,
  fontSize: 140,
});

export const ResponseTimeSlide = Slide({
  title: "Response time",
  notes: "Ask how long a page should take to load.",
  objects: [title, bar, label],
  animations: [
    [
      Animate(bar, { width: scaleX(0.4) }, { duration: 800, block: true }),
      FadeIn(label),
    ],
  ],
});
```

## Core rules

- Slides are 3840×2160 by default, with `(0, 0)` at the top left. In `size.ts`, `position(0.5, 0.5)` returns `{ x, y }` for a proportion of the slide, and `scaleX` and `scaleY` return one number.
- `anchor` is the point of the object at `(x, y)`: `Anchor.TOP_LEFT` by default, but a `Circle`'s center.
- Later objects are drawn over earlier ones.
- Each entry in `animations` is one build, played by one key press. A nested array is one build whose animations start together.
- Animations refer to the exact object in `objects`. Animating a copy, like `{ ...title }`, does nothing.
- Every slide starts from its objects' original properties. Nothing carries over between slides.
- To make something appear, use `FadeIn`, `Show`, or `Draw` for lines, paths, and charts. It starts out hidden by itself. Before 0.18.0 (0.18.2 for `Show`), start it with `opacity: 0` or `drawn: 0`, and animate `drawn` to `1` instead of using `Draw`.
- `Animate` speeds up and slows down smoothly by default. Before 0.18.0, it's linear, so pass `easing: Easing.CUBIC` for nearly all movement.
- Text, shapes, and lines are black by default. Set colors on a dark background.
- Text only wraps if it has a `width` or `maxWidth` (0.15.2+).
- Show code and terminals with the `presenter-code` package, which highlights and animates them. See [text.md](references/text.md#code).
- Don't use browser globals like `document` in modules, since exports load slides in Node.js.

## Checking slides

Run `scripts/render-slides.mjs`, next to this file, from the presentation's directory:

```bash
node <skill-directory>/scripts/render-slides.mjs --slides 3,5-7 --all-builds --sheet --output /tmp/slides
```

- Leave out `--slides` for the whole deck, and `--all-builds` for only the builds that would be exported.
- `--sheet` adds contact sheets (`sheet.png`, or `sheet-01.png` and so on). Check layout and the order of builds there, then open full images for small text and contrast.
- `--frames 3` adds 3 moments during each build. Use it on slides where things move, and look for objects that cross or cover each other.
- It lists text that's past or near an edge of the slide, but doesn't notice overlaps.
- 3D scenes are left out. Use `npx presenter export images` for those.

If `skia-canvas` can't be installed, look at slides in a browser instead.

Check every build for text that overflows or overlaps, uneven margins, objects that are almost aligned, anything visible too early or hidden too late, and text that's too small or low in contrast. Ask the user to watch important animations, since images can't show pacing.

## References

- [design.md](references/design.md): sizes, layout, motion, and a starting theme
- [text.md](references/text.md): styling, wrapping, boxes, lists, numbers, Markdown text and slides, code and terminals, and fonts
- [objects.md](references/objects.md): shapes, lines, images, QR codes, equations, groups, grids, masks, and custom objects
- [charts.md](references/charts.md): charts and tables
- [animation.md](references/animation.md): builds, timing, notes, diagrams, transitions between slides, and narrated videos
- [exporting.md](references/exporting.md): PDF, PowerPoint, images, and videos
- [advanced.md](references/advanced.md): 3D, interactive slides, live polls and remote control, web content, templates, and shared themes

For more, see the [tutorial](https://presenter.js.org/tutorial/start), which has a page with examples for each topic, and the [reference](https://presenter.js.org/docs).
