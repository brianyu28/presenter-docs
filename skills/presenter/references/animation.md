# Animation

```typescript
animations: [
  FadeIn(first), //                       Build 1
  [FadeOut(first), FadeIn(second)], //    Build 2: both start together
  Animate(second, { x: 2400 }), //        Build 3
];
```

A slide starts at build 0, its starting state.

| Function | What it does | Default |
| --- | --- | --- |
| `Animate(object, props, options)` | Changes properties over time | 1000 ms, cubic |
| `FadeIn(object, options)`, `FadeOut` | Animates `opacity` | 500 ms, cubic |
| `Draw(object, options)` | Animates `drawn` to `1` | 1000 ms, cubic |
| `Morph(from, to, options)` (0.19.0+) | Turns any objects into any others, like a circle into text. Lists match in order. Put all in `objects`; `to` starts hidden | 1000 ms, cubic |
| `Sequence(steps)` | Plays steps one after another in a build | |
| `Update(object, props, options)` | Changes properties immediately | |
| `Show(object)`, `Hide(object)` | Sets `opacity` immediately. `Show` hides the object until then | |
| `PlayVideo(video, options)`, `PauseVideo(video)` (0.20.0+) | Plays a video from wherever it is. With `{ from: 2000, to: 5000 }`, it plays only that part, in milliseconds | |
| `Pause(duration)` | Delays what's after it in a build | 1000 ms |

Options are `duration`, `delay`, `easing`, `block`, `interpolators`, `isKey`, `notes`, and `shortcut`. A number by itself is a `duration`. Easings are `Easing.LINEAR`, `CUBIC`, `CUBIC_IN`, `CUBIC_OUT`, and `BACK_IN_OUT`, or any function of `0`–`1`.

## Timing within a build

- `block: true` makes everything after it wait until it's finished.
- `Pause` counts from when the previous animations *started*, unless they block.
- `delay` only affects its own animation.
- To stagger, use `FadeIn(items, { stagger: 100 })`. `Animate`, `FadeOut`, and `Draw` take lists too.
- `Sequence([FadeIn(box), Draw(arrow), [FadeIn(circle), FadeIn(label)]])` starts each step when the last one ends. A step can be a list that plays together.
- Don't animate the same property of an object twice at once.
- `[Update(pointer, { x: 900 }), FadeIn(pointer)]` moves something while it's hidden.

## Speaker notes

`notes` on a slide are for its starting state, and `notes` on any one animation are for its build. A build without notes keeps showing the previous ones. Notes can have Markdown, where a single newline is a space (0.20.0+).

## Step-by-step diagrams

Write functions that return arrays of animations, and spread them into builds:

```typescript
const changeCaption = (from: Text, to: Text) => [
  FadeOut(from, 250),
  FadeIn(to, { delay: 250, duration: 350 }), // Never overlaps the old one
];

const setActive = (cell: Text, active: boolean) =>
  Animate(cell, { backgroundColor: active ? theme.active : theme.surface }, 400);

animations: [
  [FadeIn(captions[0]!), setActive(cells[7]!, true)],
  [...changeCaption(captions[0]!, captions[1]!), setActive(cells[7]!, false), setActive(cells[11]!, true)],
];
```

Plan every state before coding, and check that each build leaves things ready for the next. New projects type array items as possibly `undefined`, so `cells[0]` needs a `!` or a check.

## Moving objects between slides

Give objects the same `key` on both slides, and set the second slide's `transition`:

```typescript
Slide({ objects: [Circle({ key: "earth", x: 2700, y: 980, radius: 120 })] });
Slide({
  objects: [Circle({ key: "earth", x: 1200, y: 1080, radius: 600 }), details],
  transition: MatchTransition({ duration: 800 }),
});
```

Matched objects move, and the rest fade. Same `key` on different kinds of objects morphs (0.19.0+). Objects that look the same on both slides match without a `key`. Set `transition` on `Presentation` for every slide, and `transition: null` on a slide to opt out.

A slide with `autoPlayFirstBuild: true` plays its first build as soon as it's shown.

## Builds in exports

PDFs, PowerPoint files, and images only include each slide's final build. For step-by-step slides, choose others that make sense as a page:

- `isKey: true` in an animation's options includes its build.
- On a slide, `isStartKey: true` includes build 0, `isAllKey: true` includes every build, and `isEndKey: false` leaves out the last.

## Narrated videos

```typescript
const StepsSlide = Slide({
  duration: 12000, // Milliseconds
  objects: [first, second],
  animations: [[FadeIn(first, { delay: 1500 }), Show(second, { delay: 6000 })]],
});

Presentation({
  title: "How Search Works",
  slides: [StepsSlide],
  soundtrack: Soundtrack({ src: "/narration.mp3" }),
});
```

This plays in real time in the editor and exported videos. Presenting still advances by build, without audio. Builds play one after another without waiting, so use one build per slide, with delays from the start of the slide. Ask the user for the narration's timings rather than guessing.
