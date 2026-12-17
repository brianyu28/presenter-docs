# Animation

## Contents

- [Builds](#builds)
- [Timing within a build](#timing-within-a-build)
- [Speaker notes](#speaker-notes)
- [Step-by-step diagrams](#step-by-step-diagrams)
- [Other patterns](#other-patterns)
- [Continuing from one slide to the next](#continuing-from-one-slide-to-the-next)
- [Builds in exports](#builds-in-exports)
- [Narrated videos](#narrated-videos-0130)

## Builds

```typescript
animations: [
  FadeIn(first), //                       Build 1
  [FadeOut(first), FadeIn(second)], //    Build 2: both start together
  Animate(second, { x: 2400 }), //        Build 3
];
```

A slide first shows build 0, its starting state. Each press of the arrow key plays the next build.

| Function                          | What it does                          | Default               |
| --------------------------------- | ------------------------------------- | --------------------- |
| `Animate(object, props, options)` | Changes numbers and colors over time  | 1000 ms, linear       |
| `FadeIn(object, options)`         | Animates `opacity` to 1               | 500 ms, `Easing.CUBIC` |
| `FadeOut(object, options)`        | Animates `opacity` to 0               | 500 ms, `Easing.CUBIC` |
| `Update(object, props)`           | Changes properties immediately        |                       |
| `Show(object)`, `Hide(object)`    | Sets `opacity` to 1 or 0 immediately  |                       |
| `Text.writeOn(text, options)`     | Shows text one character at a time    | 1000 ms, linear       |
| `Pause(duration)`                 | Delays what comes after it in a build | 1000 ms               |

Options are `duration`, `delay`, `easing`, `block`, `interpolators`, `isKey`, `notes` **(0.9.2+)**, and `shortcut`. For `Animate`, `FadeIn`, and `FadeOut`, a number by itself is a shorthand for `duration`. `Update`, `Show`, `Hide`, and `Pause` also take a last argument, with only `isKey`, `notes`, and `shortcut`, plus `delay` for `Update`, `Show`, and `Hide` **(0.13.0+)**.

Easings are `Easing.LINEAR`, `CUBIC`, `CUBIC_IN`, `CUBIC_OUT`, and `BACK_IN_OUT`, or any function from `0`–`1` to progress.

To avoid repeating options, define them once:

```typescript
const ease = (duration = 800) => ({ duration, easing: Easing.CUBIC });

Animate(box, { x: 2400 }, ease());
```

## Timing within a build

Animations in a nested array all start at the same time unless something delays them:

```typescript
[
  Animate(box, { x: 2400 }, { ...ease(), block: true }), // Everything after this waits for it
  FadeIn(label),
  Pause(300), //                                            Adds 300 ms after `label` starts
  FadeIn(caption),
];
```

- `block: true` makes everything after it wait until it's finished.
- `Pause` waits from when the previous animations *started*, unless they have `block: true`.
- `delay` only affects its own animation.

To stagger a list:

```typescript
items.map((item, index) => FadeIn(item, { delay: index * 100 })),
```

Don't animate the same property of an object twice at the same time.

Animations in a build are applied in order, so `Update(pointer, { x: 900 })` followed by `FadeIn(pointer)` safely moves something while it's hidden. **(0.13.0+)** With delays, they're applied in the order they start.

## Speaker notes

**(0.9.2+)** `notes` on a slide are for its starting state, and `notes` on an animation are for that build:

```typescript
Slide({
  notes: "Ask for a guess before moving on.",
  objects: [question, answer, source],
  animations: [
    [FadeIn(answer, { notes: "Explain why most people guess too low." }), FadeIn(source)],
  ],
});
```

- In a nested build, put the notes on any one of its animations. If several have notes, they're joined together.
- While presenting, a build without notes keeps showing the previous ones, so give a build its own notes when there's something new to say.
- Notes can have several lines.
- Exported notes include those from builds that aren't exported, alongside the next build that is.

## Step-by-step diagrams

For a diagram that goes through several states, write functions that return an array of animations, and spread them into builds:

```typescript
const captions = ["The middle is 38", "38 is too small, so look right"].map((text) =>
  Body(text, { x: 240, y: 1700, opacity: 0 }),
);

/** Fades out the old caption before its replacement fades in, so they never overlap. */
const changeCaption = (from: number, to: number) => [
  FadeOut(captions[from]!, 250),
  FadeIn(captions[to]!, { delay: 250, duration: 350 }),
];

const highlight = (cell: Cell) => [
  Animate(cell.background, { fillColor: theme.active }, ease(400)),
  Animate(cell.label, { color: theme.background }, ease(400)),
];

/** Restores a cell's colors as well as dimming it, so that its label is still readable. */
const dim = (cell: Cell) => [
  Animate(cell.background, { fillColor: theme.surface }, ease(400)),
  Animate(cell.label, { color: theme.text }, ease(400)),
  Animate(cell.group, { opacity: 0.3 }, ease(400)),
];

// In animations:
[
  [FadeIn(captions[0]!, { notes: "Start in the middle." }), ...highlight(cells[7]!)],
  [...changeCaption(0, 1), ...cells.slice(0, 8).flatMap(dim)],
];
```

Here, `Cell` is an object with a `group`, `background`, and `label`, like those in the "Grid" example in [objects.md](objects.md). Write out every state before coding, and check that each build leaves everything ready for the next.

## Other patterns

**Draw, then fill.** Start with `drawn: 0` and `fillColor: Transparent(blue)`:

```typescript
[
  Animate(shape, { drawn: 1 }, { ...ease(), block: true }),
  Animate(shape, { fillColor: blue }, ease(400)),
],
```

This needs a `strokeWidth`. `drawn` only affects the stroke, so a shape with a visible `fillColor` shows its fill even when `drawn` is `0`.

**Change text.** Text content isn't interpolated, so switch it with `Update(label, { text: "New text" })`, or fade between two objects as in `changeCaption` above.

**Count up.** Give `Animate` an interpolator for numeric text:

```typescript
import { type Interpolator } from "presenter";

const numericText: Interpolator<string> = {
  check: (value, property): value is string =>
    property === "text" && typeof value === "string" && !Number.isNaN(Number(value)),
  interpolate: (from, to, progress) => {
    const decimalPlaces = to.split(".")[1]?.length ?? 0;
    return (Number(from) + (Number(to) - Number(from)) * progress).toFixed(decimalPlaces);
  },
};

Animate(counter, { text: "100" }, { duration: 1500, interpolators: [numericText] });
```

This keeps as many decimal places as the final text has, so `"1.50"` counts in hundredths. The text has to be only a number, so put units or a `%` in a separate `Text`.

**Morph one path into another:**

```typescript
Animate(shape, { path: STAR }, { ...ease(), interpolators: [getSmoothPathInterpolator(CIRCLE, STAR)] });
```

**Move along with something else.** Put both in a `Group` and animate the group.

## Continuing from one slide to the next

Nothing carries over between slides, so to make two slides look continuous, start the second with its objects as they were at the end of the first:

```typescript
// The end of the previous slide
export const boxAtEnd = { ...box, x: 2400, fillColor: blue };
```

Use `boxAtEnd` itself in the next slide's `objects` and `animations`. With `autoPlayFirstBuild: true` on the second slide **(0.11.0+)**, its first build plays as soon as the presenter advances, so the change of slides isn't visible.

## Builds in exports

PDFs, PowerPoint files, and images only include a slide's final build by default. If the slide fades things out, or earlier builds matter on their own, mark what to include:

- `isKey: true` in an animation's options includes the state after that build
- `isStartKey: true` on the slide includes build 0
- `isAllKey: true` on the slide includes every build
- `isEndKey: false` on the slide leaves out the final build

```typescript
animations: [
  [...changeCaption(0, 1), Animate(range, { width: 800 }, { ...ease(), isKey: true })],
  FadeIn(result),
];
```

In a nested build, `isKey` on any one animation is enough. Mark builds that make sense as a page on their own, such as each completed step of a diagram, rather than every small change.

## Narrated videos (0.13.0+)

A presentation with a `soundtrack`, or with a `duration` on any slide, is a video. It plays in real time when exported as a video or frames and in the editor, but presenting it still advances one build at a time, without the audio.

```typescript
import { FadeIn, Presentation, Show, Slide, Soundtrack } from "presenter";

const StepsSlide = Slide({
  duration: 12000, // Milliseconds in the video
  objects: [title, first, second],
  animations: [[FadeIn(first, { delay: 1500 }), Show(second, { delay: 6000 })]],
});

export const presentation = Presentation({
  title: "How Search Works",
  slides: [TitleSlide, StepsSlide],
  soundtrack: Soundtrack({ src: "/narration.mp3", start: 0 }),
});
```

- A slide's builds play one after another as soon as it starts, with no wait between them. Delays count from the start of their build, so with one build per slide, each `delay` is the time since the slide started. Time changes to the narration this way.
- A slide without a `duration` lasts as long as its builds take, so a slide with neither is left out. Builds that run past the `duration` are cut off, with a warning.
- `Soundtrack` `src` is a path in `public/`, like an image's, or a URL. `start` is where in the audio the first slide starts, in milliseconds, and must be 0 or more.
- Ask the user for the narration's timings, such as when each slide's topic starts, rather than guessing. The editor shows the audio on the timeline, where they can drag a slide's end to set its `duration`.

To export it, see "Videos" in [exporting.md](exporting.md).
