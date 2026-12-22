# Objects

Import from `presenter`, except where noted. Every object has `opacity` and `description` (for screen readers; set it on images and diagrams that carry information).

## Colors

`Color("#2563eb")`, `Color(37, 99, 235)`, or `Color(0, 0, 0, 0.5)`, plus `Color.WHITE`, `BLACK`, `RED`, `GREEN`, `BLUE`, and `TRANSPARENT`. CSS names don't work. To animate a color in from nothing, start with `Transparent(color)`.

## Shapes

```typescript
Rectangle({ x: 200, y: 200, width: 800, height: 400, cornerRadius: 30, fillColor: blue });
Circle({ x: 1920, y: 1080, radius: 200, fillColor: blue }); // x and y are the center
Polygon({ points: [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 200, y: 300 }] }); // No x or y
```

All have `fillColor`, `strokeColor`, `strokeWidth` (`0`), and `drawn`, which only affects the stroke. For an outline, use `fillColor: Color.TRANSPARENT` with a `strokeWidth`.

## Lines

```typescript
Line({ startX: 400, startY: 1080, endX: 1600, endY: 1080, width: 12, color: gray });
Arrow({ startX: 400, startY: 1080, endX: 1600, endY: 1080, width: 12, color: gray });
```

`width` is the thickness. Both have `drawn`. `Line` has `isRounded`, and `Arrow` has `arrowheadSize`, `isArrowheadDoubled`, and `isArrowheadFilled`. Leave a gap of 20–40 pixels between an arrow and what it connects.

For dashes, set `dashLength` and optionally `dashGap` on a `Line`, `Arrow`, or `Path` (0.15.2+). For dots, use `isRounded: true` with a `dashLength` equal to the thickness.

## Path

```typescript
Path({
  x: 1920,
  y: 1080,
  anchor: Anchor.CENTER,
  width: 800,
  height: 400,
  viewboxWidth: 100, // The path's own coordinates
  viewboxHeight: 50,
  path: "M 0 50 C 25 0, 75 0, 100 50",
  strokeColor: blue,
  strokeWidth: 12,
});
```

No fill by default. Animate `drawn` to draw it. To morph it, animate `path` with `interpolators: [getSmoothPathInterpolator(from, to)]`.

## Images and QR codes

```typescript
Image({ imagePath: "/photo.jpg", x: 200, y: 200, width: 1600, height: 900, cornerRadius: 30 });
SVG({ svg: "<svg viewBox=\"0 0 24 24\">...</svg>", x: 200, y: 200, width: 300, height: 300 });
QRCode({ text: "https://example.com", x: 200, y: 200, size: 800 }); // 0.15.0+
```

Images are stretched to `width` and `height`, so match the file's aspect ratio. `SVG` takes markup. For a file, use `Image`.

## Equation

Run `npm install @mathjax/src @mathjax/mathjax-newcm-font`.

```typescript
import { Equation } from "presenter/equation";

const equation = Equation(String.raw`\frac{1}{2} x = 4`, {
  ...position(0.5, 0.5),
  anchor: Anchor.CENTER,
  fontSize: 240,
});

Animate(equation, { latex: "x = 8" }, ease()); // 0.15.0+
```

Parts in both equations move, and the rest fade. To choose what matches, wrap parts of both in `\key{name}{...}`.

## Group

```typescript
Group([background, label], { x: 1920, y: 1080, width: 1200, height: 700, anchor: Anchor.CENTER });
```

Children are positioned from the group's top left. Set `width` and `height`, which aren't calculated, for `anchor` and rotation to work. Add only the group to the slide. Groups animate `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation` (degrees), `skewX`, `skewY`, and `opacity`, and their children can still be animated.

For copies, write a function that returns a group, along with any parts to animate. One object can't be in two places.

## Grid (0.15.0+)

```typescript
const cards = ["Plan", "Build", "Test", "Ship"].map((name) =>
  Text(name, {
    width: 700,
    height: 500,
    alignment: Alignment.CENTER,
    verticalAlignment: VerticalAlignment.MIDDLE,
    backgroundColor: theme.surface,
  }),
);
const grid = Grid({
  items: cards,
  cols: 2,
  gapX: 60,
  gapY: 60,
  ...position(0.5, 0.5),
  anchor: Anchor.CENTER,
});
```

Add only the grid to the slide. Each card can still be animated, and animating `items` or `cols` moves cards to their new places. Cells fit their items unless `cellWidth` or `cellHeight` is set, and `null` leaves one empty. A grid that takes `rows` and an `objects` function is the older kind, which is now `Grid.cells`.

## Mask and Spotlight

```typescript
const reveal = Mask([photo], { x: 200, y: 200, width: 0, height: 900 }); // Animate its width
const spotlight = Spotlight({ x: 400, y: 400, width: 900, height: 500, color: Color(0, 0, 0, 0.7), opacity: 0 });
```

`Mask` shows only what's inside it, and its children keep their slide coordinates. `Spotlight` dims everything outside it that's earlier in `objects`.

## Custom objects (0.15.0+)

`defineObject` makes an object that's redrawn from its properties, so that one animation can change everything in it:

```typescript
const Meter = defineObject({
  type: "Meter",
  defaults: { value: 0, x: 0, y: 0, width: 1000 },
  draw: ({ value, x, y, width }) => [
    Rectangle({ x, y, width, height: 100, fillColor: gray }),
    Rectangle({ x, y, width: width * value, height: 100, fillColor: blue }),
  ],
});

const meter = Meter({ value: 0.2, x: 400, y: 1000 });
Animate(meter, { value: 0.9 }, ease());
```

`draw` must give the same result for the same properties, so don't use randomness. Its second argument has `boundsOf(object)`, to follow another object on the slide, `measureText(text)`, and `slideSize`.
