# Objects

Import everything here from `presenter`. Every object also has `opacity` (default `1`) and `description` **(0.9.3+)**, which describes it for screen readers.

## Contents

- [Colors](#colors)
- [Rectangle, Circle, and Polygon](#rectangle-circle-and-polygon)
- [Line and Arrow](#line-and-arrow)
- [Path](#path)
- [Image and SVG](#image-and-svg)
- [Equation](#equation-0130) **(0.13.0+)**
- [Group](#group)
- [Grid](#grid)
- [Mask](#mask)
- [Spotlight](#spotlight)
- [Reusable components](#reusable-components)

## Colors

```typescript
Color("#2563eb");
Color(37, 99, 235);
Color(0, 0, 0, 0.5); // Last value is alpha, from 0 to 1
```

Also `Color.WHITE`, `BLACK`, `RED`, `GREEN`, `BLUE`, and `TRANSPARENT`. CSS names and `rgb()` strings don't work. Three-digit hex like `#fff` needs **0.10.2+**.

To animate a color in from nothing, start from `Transparent(color)`, which is the same color with no alpha. `Opaque(color)` does the opposite.

## Rectangle, Circle, and Polygon

```typescript
Rectangle({ x: 200, y: 200, width: 800, height: 400, cornerRadius: 30, fillColor: blue });
Circle({ x: 1920, y: 1080, radius: 200, fillColor: blue });
Polygon({ points: [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 200, y: 300 }], fillColor: blue });
```

All three have `fillColor` (default black), `strokeColor` (default black), `strokeWidth` (default `0`), and `drawn` (default `1`).

- For an outline only, use `fillColor: Color.TRANSPARENT` with a `strokeWidth`.
- A circle's `x` and `y` are its center. Other anchors, like `Anchor.TOP_LEFT`, work from Presenter.js 0.12.1, and earlier versions ignore them.
- A polygon has no `x` or `y`. Its points are slide coordinates. Put it in a `Group` to move it.

## Line and Arrow

```typescript
Line({ startX: 400, startY: 1080, endX: 1600, endY: 1080, width: 12, color: gray });
Arrow({ startX: 400, startY: 1080, endX: 1600, endY: 1080, width: 12, color: gray });
```

`width` is the thickness, and these use `color` rather than `strokeColor`. Both have `drawn` and `isDrawnFromCenter`.

- `Line` also has `isRounded`.
- `Arrow` also has `arrowheadSize` (default `width * 4`), `isArrowheadDoubled`, and `isArrowheadFilled`.

When connecting shapes, leave a gap of 20–40 pixels between the arrow and each shape.

## Path

```typescript
Path({
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 800,
  height: 400,
  viewboxWidth: 100,
  viewboxHeight: 50,
  path: "M 0 50 C 25 0, 75 0, 100 50",
  strokeColor: blue,
  strokeWidth: 12,
});
```

`path` is SVG path data in the coordinates of the viewbox, which is stretched to `width` and `height`. The viewbox defaults to the same size. Paths have no fill by default. `isRounded` rounds the ends of the stroke, and `isRoundedLineJoin` **(0.10.2+)** rounds its corners. Animate `drawn` to draw it.

## Image and SVG

```typescript
Image({ imagePath: "/photo.jpg", x: 200, y: 200, width: 1600, height: 900, cornerRadius: 30 }); // 0.10.0+
SVG({ svg: "<svg viewBox=\"0 0 24 24\">...</svg>", x: 200, y: 200, width: 300, height: 300 });
```

- Put image files in `public/` and refer to them from its root, as in `/photo.jpg`.
- Images are stretched to `width` and `height`, so match the file's aspect ratio.
- Before 0.10.0, or to reuse an image, register it in the presentation and refer to it by ID: `Presentation({ resources: { images: { photo: "/photo.jpg" } } })`, then `Image({ imageId: "photo" })`.
- `smooth: false` keeps pixel art sharp.
- `SVG` takes complete markup as a string. For an SVG file, use `Image`.

## Equation (0.13.0+)

Run `npm install @mathjax/src @mathjax/mathjax-newcm-font`, then import `Equation` from `presenter/equation`. It needs no renderer setup.

```typescript
import { Equation } from "presenter/equation";

const loss = Equation(String.raw`\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2`, {
  ...position(0.5, 0.5),
  anchor: Anchor.CENTER,
  fontSize: 140,
  color: Color("#1e293b"),
});
```

## Group

```typescript
const card = Group([background, label], {
  x: 1920,
  y: 1080,
  width: 1200,
  height: 700,
  anchor: Anchor.CENTER,
});
```

For text on a background, give the `Text` a box of its own instead **(0.13.0+)**. See [Boxes](text.md#boxes-0130).

Children are positioned relative to the group's top left. `width` and `height` aren't calculated from the children, and without them `anchor` has no effect.

A group can be animated with `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation` (degrees), `skewX`, `skewY`, and `opacity`. Its children can be animated too, as long as you keep references to them. Set `previewColor` temporarily to see a group's bounds.

## Grid

```typescript
const cards = ["Plan", "Build", "Test", "Ship"].map((name) => {
  const background = Rectangle({ width: 700, height: 500, cornerRadius: 30, fillColor: theme.surface });
  const label = Body(name, { x: 350, y: 250, anchor: Anchor.CENTER });
  const group = Group([background, label], { width: 700, height: 500 });
  return { background, group, label };
});

const { grid } = Grid({
  x: 1920,
  y: 1200,
  anchor: Anchor.CENTER,
  rows: 2,
  cols: 2,
  width: 700, // Size of each cell, not of the grid
  height: 500,
  gapX: 60,
  gapY: 60,
  objects: (row, col) => cards[row * 2 + col]?.group ?? null,
});
```

Add only `grid` to the slide. Creating the cells first, as above, keeps references to their parts, so that you can animate `cards[0]!.background`. (`Grid` also returns its `objects`, but their specific types are lost.)

Position each cell's object relative to the cell's top left. Return `null` for an empty cell. `width` and `height` can be functions of `(row, col)`. New projects treat array items as possibly `undefined`, so `cards[0]` needs a check or a `!`.

## Mask

```typescript
const reveal = Mask([photo], { x: 200, y: 200, width: 0, height: 900 });
// In animations:
Animate(reveal, { width: 1600 }, { easing: Easing.CUBIC });
```

Shows only what's inside a rectangle. Unlike a group's, its children keep their slide coordinates. `preview: true` temporarily shows its bounds.

## Spotlight

**(0.9.0+)** Dims everything except a rectangle. Place it after the objects it should dim:

```typescript
const spotlight = Spotlight({
  x: 400,
  y: 400,
  width: 900,
  height: 500,
  cornerRadius: 40,
  color: Color(0, 0, 0, 0.7), // Alpha is how much to dim
  opacity: 0,
});
```

Fade it in, then animate `x`, `y`, `width`, and `height` to move between things.

## Reusable components

Write a function that returns a group. If parts need to be animated, return those too:

```typescript
export function Server(name: string, props: { x: number; y: number }) {
  const status = Circle({ x: 560, y: 60, radius: 24, fillColor: green });
  const group = Group(
    [
      Rectangle({ width: 620, height: 360, cornerRadius: 30, fillColor: theme.surface }),
      Body(name, { x: 310, y: 180, anchor: Anchor.CENTER }),
      status,
    ],
    { width: 620, height: 360, anchor: Anchor.CENTER, ...props },
  );
  return { group, status };
}
```

Call it once for each copy. The same object can't be in two places on a slide with different positions.
