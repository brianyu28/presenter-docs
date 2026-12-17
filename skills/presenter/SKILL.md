---
name: presenter
description: Create, edit, animate, review, and export slide presentations built with Presenter.js, the `presenter` npm package. Use when the user asks for a Presenter.js presentation or deck, wants slides or animated diagrams written as TypeScript code, or is working in a project that depends on `presenter`.
---

# Presenter.js

Presenter.js presentations are TypeScript projects. A presentation is a list of slides, a slide is a list of objects plus a list of animations, and everything is drawn to a canvas at exact pixel coordinates. Nothing is laid out automatically, so always render slides and look at them before saying they're done.

## Check the version first

This skill covers Presenter.js up to **0.13.0**. In an existing project, check what's installed before writing any code:

```bash
npm ls presenter
```

If it's older than 0.13.0, read [references/versions.md](references/versions.md) and only use what that version supports. Features marked **(0.x.0+)** in this skill need at least that version. Don't upgrade a project without asking, since upgrading can change how existing slides look. If it's newer than 0.13.0, the types in `node_modules/presenter/dist` are more current than this skill.

Those types are also the best source for exact property names and defaults in any version.

## Workflow

1. **Set up.** For a new presentation, run `npm create presenter my-talk`. It creates `my-talk/` and installs its packages, without asking questions if a name is included. Install `skia-canvas` too, which is needed to check slides and to export. Commands here use npm, but if the project has another package manager's lockfile, such as `pnpm-lock.yaml`, install packages with that instead. Give the presentation a proper `title` in `src/presentation.ts` and `index.html`, since exported files are named after it, and replace the sample `TitleSlide.ts`. In an existing project, read the theme, `size.ts`, and two or three slides, and follow their conventions.
2. **Plan.** List the slides with the one point each makes and what appears at each build. For a whole deck, share the outline with the user before building it if the content or direction is uncertain.
3. **Write slides.** Use one file per slide in `src/slides/`, and add each to `src/presentation.ts`. Put shared colors, fonts, and text styles in one place, such as `src/theme.ts`.
4. **Type check.** Run `npx tsc --noEmit`, and fix any errors before rendering. It catches misspelled and unsupported properties.
5. **Render and look.** See [Checking slides](#checking-slides). Fix what's wrong, then render again.
6. **Export, if they asked for a file.** A PDF or PowerPoint file only has the *final* build of each slide unless others are marked with `isKey`, so mark the important steps of animated slides first. See [references/exporting.md](references/exporting.md), then check the exported file.
7. **Hand off.** Tell the user to run `npm run serve` and open `http://localhost:8080`. If they'd like to adjust slides by hand, they can run `npx presenter-editor` to open the visual editor, which saves its changes to the same source files. It needs 0.13.0 or later, or use `npx presenter-editor@0.2.0` for 0.11 or 0.12.

## Project structure

```
src/main.ts             starts the presentation in the browser
src/presentation.ts     exports `presentation`, with its title, size, and slides
src/size.ts             slide size, and the position, scaleX, and scaleY helpers
src/slides/*.ts         one slide per file
public/                 images, referred to as "/photo.png" (create it if it's missing)
presenter.config.ts     optional export settings (0.11.0+)
```

## A complete slide

```typescript
import { Anchor, Animate, Color, Easing, FadeIn, FontWeight, Rectangle, Slide, Text } from "presenter";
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
  cornerRadius: 24,
  fillColor: Color("#2563eb"),
  description: "Response time, which shrinks from 800 ms to 400 ms.",
});

const label = Text("400 ms", {
  x: bar.x + scaleX(0.4) + 60,
  y: bar.y + bar.height / 2,
  anchor: Anchor.LEFT,
  fontSize: 140,
  opacity: 0,
});

export const ResponseTimeSlide = Slide({
  title: "Response time",
  notes: "Ask how long people think a page should take to load.",
  objects: [title, bar, label],
  animations: [
    [
      Animate(bar, { width: scaleX(0.4) }, { duration: 800, easing: Easing.CUBIC, block: true }),
      FadeIn(label),
    ],
  ],
});
```

## Core rules

- **Coordinates are pixels** on a 3840×2160 slide by default, so sizes are about twice what they'd be at 1080p. `(0, 0)` is the top left. `position(0.5, 0.5)` returns `{ x, y }` for a proportion of the slide, and `scaleX` and `scaleY` return one number.
- **`anchor`** is the point of the object placed at `(x, y)`. It defaults to `Anchor.TOP_LEFT` for every object except `Circle`, whose `(x, y)` is its center.
- **Order is layering.** Later objects are drawn over earlier ones.
- **Each entry in `animations` is one build**, played by one press of the arrow key. A nested array is one build whose animations start together.
- **Objects are never mutated.** Animations refer to the exact object in the slide's `objects`. A copy made with `{ ...title }` is a different object, and animating it does nothing.
- **Every slide starts fresh** from its objects' original properties. What an animation did on one slide doesn't carry over to the next.
- **To make something appear, start it hidden.** Set `opacity: 0` and use `FadeIn`, or `drawn: 0` and animate `drawn` to `1`.
- **`Animate` is linear by default.** Pass `easing: Easing.CUBIC` for nearly all movement. `FadeIn` and `FadeOut` already use it.
- **A `Group` needs an explicit `width` and `height`** to be anchored or rotated correctly, and its children are positioned relative to its top left. Only add the group to the slide, not its children as well.
- **Text, shapes, and lines are black by default**, so set a color on everything if the background is dark.
- **Text doesn't wrap** unless it has a `width` **(0.11.0+)**.
- **Keep modules free of browser globals** like `document` and `window`, since exports also load slides in Node.js.

## Checking slides

`scripts/render-slides.mjs`, next to this file, saves images of only the slides you choose. Run it from the presentation's directory, using this skill's actual path:

```bash
node <skill-directory>/scripts/render-slides.mjs --slides 3,5-7 --all-builds --sheet --output /tmp/slides
```

Leave out `--slides` for the whole deck, and `--all-builds` for only the builds that would be exported. `--sheet` adds contact sheets with up to 12 images each: `sheet.png`, or `sheet-01.png` and so on if there are more. Use the sheets to find problems with layout and the order of builds, then open full images to check small text and contrast.

The script also lists text that's past an edge of the slide, or within 150 pixels of its left or right. Fix what it lists unless it's intentional, but still look at the images, since it doesn't notice text that overlaps something else. `--margin` changes the distance.

It works with 0.7.0 and later, and needs `skia-canvas`. Installing that in an existing project adds a dependency, so mention it. If it can't be installed, look at the slides with a browser tool while `npm run serve` is running.

Check every build for:

- Text that overflows its container, runs off the slide, or overlaps something
- Uneven margins, and objects that are almost but not quite aligned
- Anything visible before its build, or still hidden after it, including a title that gives away the answer
- Text that's too small or too low in contrast to read from the back of a room

To check movement, add `--frames 3` for images at 3 evenly spaced moments during each build, named like `slide-03-build-02-at-00400ms.png`. Use it with `--slides` on slides where things move, count, or happen in sequence. Look for objects that cross or cover each other, old and new text showing at once, and steps in the wrong order. Images still can't show whether the pacing feels right, so ask the user to watch important animations.

3D scenes are left out of these images. Use `npx presenter export images` for those.

## References

Read these as needed:

- [references/design.md](references/design.md): layout, type sizes, pacing, and motion. **Read this before designing a new deck or slide.**
- [references/text.md](references/text.md): rich text, wrapping, lists, Markdown, and fonts
- [references/objects.md](references/objects.md): every shape, line, image, LaTeX equation, grid, group, mask, and spotlight
- [references/animation.md](references/animation.md): builds, timing, speaker notes, step-by-step diagrams, morphing, counters, continuing between slides, and narrated videos
- [references/exporting.md](references/exporting.md): PDF, PowerPoint, images, videos, frames, and notes, and choosing which builds to include
- [references/advanced.md](references/advanced.md): 3D scenes and models, embedded web pages, slide templates, shared themes, keyboard controls, and accessibility
- [references/versions.md](references/versions.md): which version added each feature, and what to use before it

The full documentation is at https://presenter.js.org/docs/start.
