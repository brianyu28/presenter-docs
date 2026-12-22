# Text

`Text(content, properties)`, where `content` is a string, a number, or an array of rows. `\n` starts a new line.

Properties: `x`, `y`, `anchor`, `alignment` (`Alignment.LEFT`), `color` (black), `fontFamily` (`"sans-serif"`), `fontSize` (`100`), `fontStyle`, `fontWeight`, `letterSpacing` (`1` is normal, and `1.05` adds 5% of the font size), `lineSpacing` (`1`), `length` (characters to show, or `null` for all), `opacity`.

For centered text with several lines, set both `anchor: Anchor.CENTER` and `alignment: Alignment.CENTER`.

## Styling part of the text

Each row is an array of strings and `TextUnit`s. Even one row needs both brackets:

```typescript
Text([["This is ", TextUnit("important", { color: theme.accent, fontWeight: FontWeight.BOLD })]]);
```

Units can also set `subscript` or `superscript`.

## Wrapping and boxes

`width` wraps text to exactly that width. The height depends on the text, so leave room below. Text can also have a box, which moves and fades with it:

```typescript
// Fits its text
const label = Text("Step 1", {
  x: 240,
  y: 600,
  color: Color.WHITE,
  backgroundColor: theme.accent,
  cornerRadius: 1000, // A pill
  paddingX: 60,
  paddingY: 24,
});

// A fixed size, with centered text
const card = Text("Batched requests", {
  ...position(0.5, 0.5),
  anchor: Anchor.CENTER,
  width: 1200,
  height: 700,
  alignment: Alignment.CENTER,
  verticalAlignment: VerticalAlignment.MIDDLE,
  borderColor: theme.accent,
  borderWidth: 6,
  paddingX: 80,
});
```

`width` and `height` include padding. Text that doesn't fit spills out. For a box that fits its text but wraps at a limit, like a speech bubble, use `maxWidth` instead of `width` (0.15.2+).

## Numbers and changing text (0.15.0+)

```typescript
const revenue = Text(0, { format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } });

Animate(revenue, { value: 1250000 }, 1500); // Counts up to $1,250,000
```

`format` takes `Intl.NumberFormat` options plus `prefix`, `suffix`, and `locale`, or a function from a number to a string. Percentages are fractions: `0.85` with `{ style: "percent" }` is 85%.

- `Animate(label, { text: "New" })` fades between texts.
- `Text.retype(label, "New")` deletes back to where they differ and types the rest.
- `Update(label, { text: "New" })` changes it immediately.
- `Text.writeOn(label, { duration: 1200 })` types text that started with `length: 0`.

## Lists

```typescript
const item = { marker: "•", indent: 120, spaceBefore: 50 };
const list = Text([TextParagraph("First point", item), TextParagraph("Second point", item)], {
  width: 3000,
  fontSize: 130,
  paragraphs: 0, // Leave out to show them all
});

// One build per item. The layout doesn't move
animations: [Animate(list, { paragraphs: 1 }, 400), Animate(list, { paragraphs: 2 }, 400)];
```

## Markdown

```typescript
import { Markdown } from "presenter/markdown";

const notes = Markdown("- Requests are **batched**\n- Results are cached for `60s`", {
  width: 3200,
  fontSize: 110,
  theme: { strong: { color: theme.accent } },
});
```

Returns a `Text`. It supports headings, lists, quotes, links, inline styles, and code blocks without highlighting, but not tables, images, or HTML. Theme keys are `h1`–`h6`, `paragraph`, `codeBlock`, `list`, `marker`, `quote`, `strong`, `emphasis`, `code`, and `link`.

## Code

Nothing highlights code automatically. Make each line its own `Text` with `TextUnit`s for color, so that a highlight can move between lines:

```typescript
const getLineY = (line: number) => 560 + line * 120;

const lines = [
  [TextUnit("while", { color: theme.accent }), " low <= high:"],
  ["    middle = (low + high) // 2"],
].map((units, index) =>
  Text([units], {
    x: 280,
    y: getLineY(index),
    anchor: Anchor.LEFT,
    fontFamily: "Menlo, Consolas, monospace",
    fontSize: 84,
  }),
);
```

Put a `Rectangle` before the lines, and animate its `y` and `height`. A monospace character is about `0.6 × fontSize` wide.

## Fonts

For presenting, load a web font with CSS in `index.html`, or a package like `@fontsource/inter` in `src/main.ts`. Exports and `render-slides.mjs` only use fonts installed on the computer, and otherwise fall back to another.
