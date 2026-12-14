# Text

```typescript
Text(content, properties);
```

`content` is a string, or an array of rows. Each row is itself an array, even if there's only one:

```typescript
type TextContent = string | ((TextUnit | string)[] | TextParagraph)[];
```

| Property        | Default              | Notes                                                              |
| --------------- | -------------------- | ------------------------------------------------------------------ |
| `x`, `y`        | `0`                  |                                                                    |
| `anchor`        | `Anchor.TOP_LEFT`    | Positions the whole block                                          |
| `alignment`     | `Alignment.LEFT`     | Aligns lines within the block                                      |
| `color`         | `Color.BLACK`        |                                                                    |
| `fontFamily`    | `"sans-serif"`       | Can list fallbacks, separated by commas                            |
| `fontSize`      | `100`                | Pixels                                                             |
| `fontStyle`     | `FontStyle.NORMAL`   | Or `ITALIC`, `OBLIQUE`                                             |
| `fontWeight`    | `FontWeight.NORMAL`  | See [Font weights](#font-weights)                                  |
| `letterSpacing` | `1`                  | **(0.10.1+)** `1` is normal, and `1.05` adds 5% of the font size   |
| `ligatures`     | `false`              |                                                                    |
| `lineSpacing`   | `1`                  | Multiplier                                                         |
| `length`        | `null`               | Number of characters to show, where `null` is all of them          |
| `width`         | `null`               | **(0.11.0+)** Width to wrap at, where `null` doesn't wrap          |
| `opacity`       | `1`                  |                                                                    |

For centered text with several lines, set both `anchor: Anchor.CENTER` and `alignment: Alignment.CENTER`.

## Font weights

`FontWeight` has `THIN` (100), `EXTRA_LIGHT` (200), `LIGHT` (300), `NORMAL` (400), `MEDIUM` (500), `SEMI_BOLD` (600), `BOLD` (700), `EXTRA_BOLD` (800), and `BLACK` (900). A weight that the font doesn't have is replaced with its closest one.

## Several lines

Use an array of rows, where each row is an array. This works in every version:

```typescript
Text([["First line"], ["Second line"]]);
```

A `\n` in a string also starts a new line **(0.11.0+)**. In earlier versions, it doesn't.

## Styling part of the text

A row can mix strings and `TextUnit`s. A unit can override `color`, `fontFamily`, `fontSize`, `fontStyle`, `fontWeight`, `letterSpacing`, `ligatures`, `subscript`, and `superscript`:

```typescript
Text([["Looking for ", TextUnit("55", { color: theme.accent })]]); // One line still needs both brackets

Text([
  ["This is ", TextUnit("important", { color: Color("#fbbf24"), fontWeight: FontWeight.BOLD })],
  ["H", TextUnit("2", { subscript: true }), "O"],
]);
```

## Wrapping (0.11.0+)

```typescript
Text("A longer sentence that should wrap onto several lines.", { width: 2400, fontSize: 120 });
```

The block is always exactly `width` pixels wide, so `anchor` and `alignment` are relative to that width. Its height depends on how many lines it wraps to, so leave room below and check the rendered image.

PowerPoint wraps text itself so that it stays editable, which can occasionally move a word to another line.

## Lists (0.11.0+)

```typescript
const item = { marker: "•", indent: 120, spaceBefore: 50 };

Text([TextParagraph("First point", item), TextParagraph("Second point", item)], {
  width: 3000,
  fontSize: 130,
});
```

`TextParagraph` accepts `indent`, `marker` (a string or `TextUnit`), `markerIndent`, and `spaceBefore`, all in pixels. Wrapped lines align with the text, not the marker.

To reveal a list one item at a time, make each item its own `Text` and fade them in.

## Markdown (0.11.0+)

For longer text, use Markdown instead of building rows by hand:

```typescript
import { Markdown } from "presenter/markdown";

const notes = Markdown(
  `
  ## Two changes

  - Requests are **batched**
  - Results are cached for \`60s\`
  `,
  { width: 3200, fontSize: 110, color: theme.text, theme: { strong: { color: theme.accent } } },
);
```

It returns a `Text` and takes the same properties, plus `theme`. Set a `width`, since otherwise each paragraph is one long line.

- Supported: headings, paragraphs, bold, italic, inline code, links (styled, but not clickable), nested and numbered lists, task lists, quotes, and code blocks without highlighting.
- Not supported: tables, images, strikethrough, and HTML.
- Theme keys: `h1`–`h6`, `paragraph`, `codeBlock`, `list`, `marker`, `quote`, `strong`, `emphasis`, `code`, `link`. Each takes text styles and a `scale` relative to the surrounding text.
- To change the text in an animation, use `Update(notes, { text: parseMarkdown("...", { fontSize: 110 }) })`, with the same `fontSize` and `theme` as the original.

## Code

There's no code highlighting object. Make each line its own `Text`, with a monospace font and `TextUnit`s for color, so that a highlight can be lined up with any line:

```typescript
const LINE_HEIGHT = 120;
const getLineY = (line: number) => 560 + line * LINE_HEIGHT; // The center of each line

const lines = [
  [TextUnit("while", { color: theme.accent }), " low <= high:"],
  ["    middle = (low + high) // 2"],
].map((units, index) =>
  Text([units], {
    x: 280,
    y: getLineY(index),
    anchor: Anchor.LEFT,
    color: theme.text,
    fontFamily: "Menlo, Consolas, monospace",
    fontSize: 84,
  }),
);

const highlight = Rectangle({
  x: 240,
  y: getLineY(0),
  anchor: Anchor.LEFT,
  width: 2000,
  height: LINE_HEIGHT,
  cornerRadius: 16,
  fillColor: theme.surface,
});
```

Put `highlight` before `lines` in the slide's `objects`, then animate its `y` and `height` to walk through the code. Leading spaces are kept. A monospace character is about `0.6 × fontSize` wide. Use a `fontSize` of at least 80, which fits about 12 lines, and shorten the code if it doesn't fit.

## Writing text on

```typescript
const message = Text("Hello, world!", { length: 0 });
// In animations:
Text.writeOn(message, { duration: 1200 });
```

## Fonts

Fonts need to be installed, or loaded by the page for the browser. Load a web font with CSS in `index.html`, or with a package such as `@fontsource/inter` imported from `src/main.ts`.

Exports only use fonts that are installed on the computer, so a web font is replaced with a fallback in PDFs and images. If the user plans to export, choose a font that's installed, or ask them to install it. Check with `fc-list` on Linux or Font Book on macOS, or compare rendered images with and without it.
