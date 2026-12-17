# Design

These are defaults for when the user hasn't given a style. Follow an existing deck's theme first, and the user's wishes above all.

## Contents

- [One idea per slide](#one-idea-per-slide)
- [Sizes](#sizes)
- [Layout](#layout)
- [Color and type](#color-and-type)
- [Motion](#motion)
- [A starting theme](#a-starting-theme)

## One idea per slide

- Show the idea instead of describing it. Presenter.js is best at diagrams that change in front of the audience, so prefer a picture with a few labels over a bulleted list.
- Keep what the speaker will say in `notes`, not on the slide.
- Titles shouldn't give away something that's revealed later on the slide.
- Titles that state the point ("Response time fell by half") work better than topics ("Performance").
- Split a crowded slide in two rather than shrinking its text.

## Sizes

For the default 3840×2160 slide:

| Element                       | `fontSize` |
| ----------------------------- | ---------- |
| Title slide's title           | 250–350    |
| Slide title                   | 180–230    |
| Body text and main labels     | 110–150    |
| Secondary labels and captions | 80–100     |
| Code                          | 80–110     |
| Smallest readable text        | 70         |

Scale these for other slide sizes. Lines and borders look right at 8–20 pixels, and corners at 20–40. `lineSpacing` of 1.1–1.3 suits text with several lines.

## Layout

- Keep margins of at least 200 pixels on each side, and use the same ones on every slide.
- Put titles in the same place on every slide. Use pixels for margins, and `position` or `scaleX` and `scaleY` for proportions of the slide.
- Calculate positions from other objects or shared constants, such as `y: card.y + card.height / 2`, so things stay aligned when one of them moves.
- For a label in a box, give the `Text` its own box **(0.13.0+)**, with `backgroundColor`, padding, and if it needs a fixed size, `width`, `height`, and `verticalAlignment`. See [Boxes](text.md#boxes-0130). In earlier versions, center the text at a `Rectangle`'s center with `anchor: Anchor.CENTER`, and put both in a `Group` if they move together.
- Use `Grid` for repeated items instead of working out each position.
- Leave space empty. A slide doesn't need to be filled.

Text width can't be measured while writing a slide. As a rough guide, a line of sans-serif text is about `0.5 × fontSize × characters` wide, or `0.55` if it's bold. Use that to plan, then check the rendered image.

For a bold title on one line, with 240-pixel margins on a 3840-pixel slide, that's at most:

| `fontSize` | Characters |
| ---------- | ---------- |
| 180        | 33         |
| 200        | 30         |
| 230        | 26         |

Count the characters in each title before choosing a size, since every slide's title should be the same size. Shorten a title that's too long, or wrap all of them with `width` and leave room for two lines.

## Color and type

- Choose one background, one text color, one muted color, and one or two accents. Use an accent to mean something, and keep that meaning throughout.
- Dark backgrounds suit screens and recordings, and light ones suit bright rooms and printing.
- Use one font family, with weight and size for emphasis. `fontFamily` accepts fallbacks, like `"Inter, Helvetica, Arial, sans-serif"`.
- Don't rely on color alone to tell things apart. Add a label, position, or shape.

## Motion

Motion should explain something: where a thing came from, what changed, or what to look at now.

| Motion                                  | Duration    |
| --------------------------------------- | ----------- |
| Fading something in or out              | 300–500 ms  |
| Moving, resizing, or recoloring         | 600–1000 ms |
| Drawing a long path, or a large change  | 1000–1500 ms |

- Reveal things when the speaker will talk about them. One build per thing said is a good guide.
- Use `Easing.CUBIC` for movement, and `Easing.LINEAR` for counters and constant motion.
- Overlap related motion a little with a `delay` of 50–150 ms each, rather than running it all at once.
- Dim what isn't being discussed to an `opacity` of about 0.3, or use `Spotlight`, instead of removing it. If it was highlighted, restore its original colors too, since a dimmed highlight color is hard to read.
- Avoid decorative spins, bounces, and transitions on every slide.

## A starting theme

```typescript
// src/theme.ts
import { Color, Easing, FontWeight, Text, type TextContent } from "presenter";

export const theme = {
  background: Color("#0f172a"),
  text: Color("#f8fafc"),
  muted: Color("#94a3b8"),
  accent: Color("#38bdf8"),
  surface: Color("#1e293b"),
  active: Color("#fbbf24"), // For states in diagrams, like what's being looked at now
  success: Color("#4ade80"),
  fontFamily: "Inter, Helvetica, Arial, sans-serif",
  margin: 240,
};

/** Animation options for most movement. */
export const ease = (duration = 800) => ({ duration, easing: Easing.CUBIC });

type TextProps = Parameters<typeof Text>[1];

export function Title(content: TextContent, props: TextProps = {}) {
  return Text(content, {
    x: theme.margin,
    y: 200,
    color: theme.text,
    fontFamily: theme.fontFamily,
    fontSize: 200,
    fontWeight: FontWeight.BOLD,
    ...props,
  });
}

export function Body(content: TextContent, props: TextProps = {}) {
  return Text(content, {
    color: theme.text,
    fontFamily: theme.fontFamily,
    fontSize: 120,
    lineSpacing: 1.2,
    ...props,
  });
}
```

Set the background with `backgroundColor: theme.background` in `Presentation`. It applies to every slide. For one slide that's different, make its first object a full-size `Rectangle`.

Text is black by default, so on a dark background every `Text` needs a `color`. Helpers like these take care of that.
