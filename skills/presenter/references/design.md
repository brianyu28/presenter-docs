# Design

Defaults for when the user hasn't given a style. An existing deck's theme and the user's wishes come first.

## Content

- One idea per slide. Split a crowded slide rather than shrinking its text.
- Prefer a diagram that changes over a bulleted list. Keep what the speaker will say in `notes`.
- Titles that state the point ("Response time fell by half") work better than topics ("Performance"), but shouldn't give away something revealed later.

## Sizes

For a 3840×2160 slide:

| Element | `fontSize` |
| --- | --- |
| Title slide's title | 250–350 |
| Slide title | 180–230 |
| Body text and main labels | 110–150 |
| Captions, code | 80–100 |
| Smallest readable text | 70 |

Lines and borders look right at 8–20 pixels, and corners at 20–40. Use a `lineSpacing` of 1.1–1.3 for several lines.

A line of sans-serif text is about `0.5 × fontSize × characters` wide, or `0.55` if bold. A bold title with 240-pixel margins fits about 33 characters at 180, 30 at 200, and 26 at 230. Use one size for every slide's title, and shorten or wrap those that don't fit.

## Layout

- Use the same margins, of at least 200 pixels, and the same title position on every slide.
- Calculate positions from other objects or constants, like `y: card.y + card.height / 2`, so things stay aligned.
- For a label in a box, give the `Text` its own box. For repeated items, use `Grid`.
- Leave empty space.

## Color and type

- Choose one background, one text color, one muted color, and one or two accents that each mean something. Don't rely on color alone.
- Use one font family, with weight and size for emphasis.

## Motion

Motion should show where something came from, what changed, or what to look at.

- Fades take 300–500 ms, movement 600–1000 ms, and large changes up to 1500 ms.
- Use one build per thing the speaker says.
- Offset related motion by a `delay` of 50–150 ms each.
- Dim what isn't being discussed to an `opacity` of about 0.3, or use `Spotlight`. Restore any highlight color too.
- Avoid decorative motion.

## A starting theme

```typescript
// src/theme.ts
import { Color, Easing, FontWeight, Text, type TextContent } from "presenter";

export const theme = {
  background: Color("#0f172a"), // Set as `backgroundColor` in `Presentation`
  surface: Color("#1e293b"),
  text: Color("#f8fafc"),
  muted: Color("#94a3b8"),
  accent: Color("#38bdf8"),
  active: Color("#fbbf24"),
  fontFamily: "Inter, Helvetica, Arial, sans-serif",
  margin: 240,
};

export const ease = (duration = 800) => ({ duration, easing: Easing.CUBIC });

type TextProps = Parameters<typeof Text>[1];

export const Body = (content: TextContent, props: TextProps = {}) =>
  Text(content, {
    color: theme.text,
    fontFamily: theme.fontFamily,
    fontSize: 120,
    lineSpacing: 1.2,
    ...props,
  });

export const Title = (content: TextContent, props: TextProps = {}) =>
  Body(content, { x: theme.margin, y: 200, fontSize: 200, fontWeight: FontWeight.BOLD, ...props });
```
