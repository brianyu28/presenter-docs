# Charts and tables (0.15.0+)

Every property can be animated, including `data` and `rows`, which move to their new values. Set `color` for the text on a dark background, and leave out what the defaults already do well.

## Chart

```typescript
const chart = Chart({
  kind: "bar", // Or "line", "area", "scatter", "pie", "donut"
  data: { Mon: 120, Tue: 150, Wed: 90 },
  x: 240,
  y: 560,
  width: 3360, // 2400 by default
  height: 1360, // 1200 by default
  color: theme.text,
  drawn: 0, // Animate to 1 to draw it
  description: "Visitors peaked on Tuesday.",
});

animations: [
  Animate(chart, { drawn: 1 }, ease()),
  Animate(chart, { highlight: "Tue" }, ease(400)),
  Animate(chart, { annotations: [{ y: 100, label: "Goal" }] }, ease(400)),
];
```

- **Data** is a record, a list of numbers with `categories`, a list of `[x, y]`, or a list of `{ x, y, error?, color? }`. An `x` can be a `Date`.
- **Several series:** `series: [{ name, data, color?, kind? }]` in place of `data`, with `stacked: true` or `"percent"` if needed.
- **Values:** `showValues`, `valueFormat`, and `yFormat`, which take the same formats as `Text`, like `{ suffix: "%" }`.
- **Axes:** `xTitle`, `yTitle`, `yMin`, `yMax`, `yStep`, `yScale: "log"`, `horizontal`, `showYGrid`.
- **Look:** `colors` (a list, or a record by name), `legend` (`"inline"` labels the lines themselves), `fontSize`, `barRadius`, `lineWidth`, `curve`.
- **Annotations** have an `x`, a `y`, or both. A `[from, to]` range makes a band.
- `overlay: (plot) => [...]` draws any objects at `plot.at(x, y)`.
- `histogram(values)` makes a chart's data from raw numbers.

## Table

```typescript
const table = Table({
  columns: ["Planet", "Moons", { title: "Year", format: { suffix: " days" } }],
  rows: [
    ["Earth", 1, 365],
    ["Mars", 2, 687],
  ],
  x: 240,
  y: 560,
  width: 3000, // Fits its text by default
  fontSize: 110,
  color: theme.text,
  rowsShown: 0,
});

animations: [
  Animate(table, { rowsShown: null }, ease()), // Reveals every row
  Animate(table, { highlight: ["Mars", "Moons"] }, ease(400)), // Where a row and column meet
];
```

Cells can be text, numbers, objects, or `null`. Style it with `highlightColor`, `headerBackgroundColor`, `stripeColor`, `gridColor`, `showColumnLines`, `borderWidth`, `cornerRadius`, `paddingX`, and `paddingY`. Since 0.15.2, also `headerFontSize`, `headerFontWeight`, `lineWidth`, `headerLineWidth`, and `showColumnLines: "body"`, which leaves the header without column lines.
