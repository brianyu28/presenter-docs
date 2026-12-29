# Text

`Text(content, properties)`, where `content` is a string, a number, or an array of rows. `\n` starts a new line.

Properties: `x`, `y`, `anchor`, `alignment` (`Alignment.LEFT`), `color` (black), `fontFamily` (`"sans-serif"`), `fontSize` (`100`), `fontStyle`, `fontWeight`, `letterSpacing` (`1` is normal, and `1.05` adds 5% of the font size), `lineSpacing` (`1`), `length` (characters to show, or `null` for all), `opacity`.

For centered text with several lines, set both `anchor: Anchor.CENTER` and `alignment: Alignment.CENTER`.

## Styling part of the text

Each row is an array of strings and `TextUnit`s. Even one row needs both brackets:

```typescript
Text([["This is ", TextUnit("important", { color: theme.accent, fontWeight: FontWeight.BOLD })]]);
```

Units can also set `subscript`, `superscript`, `underline`, `strikethrough`, or `link` (the last three are 0.20.0+). See [Links](objects.md#links).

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
  ...centered,
  width: 1200,
  height: 700,
  alignment: Alignment.CENTER,
  verticalAlignment: VerticalAlignment.MIDDLE,
  borderColor: theme.accent,
  borderWidth: 6,
  paddingX: 80,
});
```

`width` and `height` include padding. Text that doesn't fit spills out. For a box that fits its text but wraps at a limit, like a speech bubble, use `maxWidth` instead of `width`.

## Numbers and changing text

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

Returns a `Text`. It supports headings, lists, quotes, links, inline styles, and code blocks without highlighting, but not tables, images, or HTML. Theme keys are `h1`–`h6`, `paragraph`, `codeBlock`, `list`, `marker`, `quote`, `strong`, `emphasis`, `strikethrough`, `code`, and `link`.

## Highlighting a phrase

```typescript
const highlight = TextHighlight({ text: quote, match: "great" });
```

Put it before the text in `objects`, to be behind it. Animate `match` to move it to another phrase. If a phrase appears more than once, use `{ text: "great", nth: 2 }`. It also has `color`, `cornerRadius`, `paddingX`, and `paddingY`.

## Markdown slides

`import slides from "./slides.md"` gives an array of slides, to use alone or among TypeScript ones: `slides: [TitleSlide, ...slides]`. Use TypeScript for diagrams and custom animation.

```markdown
---
layout: two-columns
---

# Title

- Shown first

<!-- pause -->

- Shown in the next build, like everything after it

<!-- Any other comment is a speaker note for the current build. -->

::right::

![Description](./photo.png)
```

- `---` starts a slide, optionally with options: `layout` (`default`, `title`, `section`, `two-columns`, `image`, `blank`), `builds: items` (one list item at a time), `transition: match`, `export: all`, `title`, `shortcut`, `description`, `duration`, and `background: none` or `foreground: none` to leave out the presentation's.
- Tables, `$$ LaTeX $$` on lines of its own, and code work too. Code needs `presenter-code`, `shiki`, and a language on the fence. `<!-- change -->` between two code blocks or equations animates one into the other.
- Images are local files, each in its own paragraph.
- `[text](https://example.com)` is a link, and `[text](#key-results)` goes to the slide called "Key Results" (0.20.0+).
- Set colors, fonts, and custom layouts with `defineSlideTheme` in `src/theme.ts`. See https://presenter.js.org/docs/markdown/themes.

## Code

For code or a terminal, use `presenter-code`, a separate package. It highlights syntax, types and edits code, moves what moved between two versions, focuses on parts of the code, and runs commands in a terminal. Run `npm install presenter-code shiki` (`shiki` is only for highlighting).

```typescript
import { Code, Terminal } from "presenter-code";
import { codeLanguage } from "presenter-code/shiki";
import pythonGrammar from "shiki/langs/python.mjs";

const python = codeLanguage(pythonGrammar);

const code = Code(before, { language: python, x: 240, y: 400, fontSize: 84, fit: [after] });
const terminal = Terminal({ window: { title: "zsh" }, x: 240, y: 1400, fontSize: 84 });

Slide({
  objects: [code.group, terminal.group],
  animations: [
    code.to(after), // Type the changes, or morph with { transition: "morph" }
    code.focus({ lines: [2, 3] }), // Or text that appears once, like "{name}"
    [...code.unfocus(), ...terminal.run("python3 greet.py", "Hello, Ada!")],
  ],
});
```

- Add `.group` to `objects`. Each method returns a list of animations for one build, so spread several to combine them. `Animate(code.group, { x: 200 })` works too.
- Call methods in the order they play, make a new `Code` or `Terminal` for each slide, and edit each at most once per build.
- `Code` also has `write`, `erase`, `replace`, `insert`, `remove`, `move`, `addFocus`, and `scroll`. `Terminal` has `type`, `enter`, `print`, `rerun`, `clear`, and the same focus methods.
- The default theme is GitHub Dark. `codeTheme` uses any other Shiki theme.

More: https://presenter.js.org/docs/code-and-terminal/code. For every option, read the types in `node_modules/presenter-code/dist`.

## Fonts

For presenting, load a web font with CSS in `index.html`, or a package like `@fontsource/inter` in `src/main.ts`. Exports and `render-slides.mjs` only use fonts installed on the computer, and otherwise fall back to another.
