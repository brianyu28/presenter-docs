# Objects

Import from `presenter`, except where noted. Every object has these:

- `opacity`
- `description`, for screen readers. Set it on images and diagrams that carry information.
- `rotation`, in degrees clockwise around its center, and `scale`, from its `anchor` (0.20.0+). Before that, put the object in a `Group`.
- `link` (0.20.0+). See [Links](#links).

## Colors

`Color("#2563eb")`, `Color(37, 99, 235)`, or `Color(0, 0, 0, 0.5)`, plus `Color.WHITE`, `BLACK`, `RED`, `GREEN`, `BLUE`, and `TRANSPARENT`. CSS names don't work. To animate a color in from nothing, start with `Transparent(color)`.

`LinearGradient({ colors: [blue, red], angle: 90 })` works as the `fillColor` of a shape and the `backgroundColor` of text, a slide, or the presentation (0.20.0+). An `angle` of 0 goes left to right, and 90 goes top to bottom. `stops` puts each color somewhere from 0 to 1.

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

To connect objects, use `Arrow({ from: box, to: circle, gap: 30 })` instead of coordinates. It attaches to the sides that face each other, or to `fromAnchor` and `toAnchor`, and follows the objects as they move.

For a line that turns or curves, set `route: LineRoute.ELBOW` or `LineRoute.CURVED` (0.20.0+). `points` lists places to go through on the way, and `cornerRadius` rounds the corners. Set `fromAnchor` and `toAnchor` if it leaves from the wrong side.

For dashes, set `dashLength` and optionally `dashGap` on a `Line`, `Arrow`, or `Path`. For dots, use `isRounded: true` with a `dashLength` equal to the thickness.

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

No fill by default. Animate `drawn` to draw it. Animating `path`, or a `Polygon`'s `points`, morphs it (0.19.0+).

## Images and QR codes

```typescript
Image({ src: "/photo.jpg", x: 200, y: 200, width: 1600, cornerRadius: 30 });
SVG({ svg: "<svg viewBox=\"0 0 24 24\">...</svg>", x: 200, y: 200, width: 300, height: 300 });
QRCode({ text: "https://example.com", x: 200, y: 200, size: 800 });
```

Give an image a `width` or a `height`, and the other follows from its file. With neither, it's the file's own size. With both, it's stretched. To switch, animate `{ width: null, height: 900 }`. A size left out is `null` in code, so to place things beside the image, use `boundsAround` in a custom object. `SVG` takes markup and needs both sizes. For a file, use `Image`.

## Video (0.20.0+)

```typescript
const clip = Video({ src: "/launch.mp4", x: 400, y: 300, width: 3000 });

animations: [PlayVideo(clip), PauseVideo(clip)];
```

It's sized like an image. `isPlaying: true` plays it when the slide opens, `isLooped: true` repeats it, and `volume: 0` mutes it. `poster` is an image to show until it plays. To play it faster or slower, animate `time`, in milliseconds, with linear easing. It keeps playing on the next slide if the same object or `key` is there with `isPlaying: true`. Use MP4, and turn animated GIFs into MP4s.

## Links (0.20.0+)

```typescript
Text("Source", { link: "https://example.com" });
Rectangle({ link: { slide: "Results" }, description: "Go to the results" });
```

`link` is a whole web address, or a slide by its title or index from 0, with an optional `build`. It works on any object, and on a `TextUnit`. Links look the same as other text, so set a `color` or `underline`. PDFs and PowerPoint files keep them.

## Equation

Run `npm install @mathjax/src @mathjax/mathjax-newcm-font`.

```typescript
import { Equation } from "presenter/equation";

const equation = Equation(String.raw`\frac{1}{2} x = 4`, {
  ...centered,
  fontSize: 240,
});

Animate(equation, { latex: "x = 8" });
```

Parts in both equations move, and the rest fade. To choose what matches, wrap parts of both in `\key{name}{...}`. Keyed parts that differ morph (0.19.0+).

## Group

```typescript
Group([background, label], { x: 1920, y: 1080, width: 1200, height: 700, anchor: Anchor.CENTER });
```

Children are positioned from the group's own origin. For `anchor` to work, set `width` and `height`, which are 0 by default, or use `null` to fit the children. A fitted group shifts when its children move or resize, so give it numbers if they're animated. In types, a group whose size is a number is a `SizedGroup`. Add only the group to the slide. Groups animate `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation` (degrees), `skewX`, `skewY`, and `opacity`, and their children can still be animated. They turn around their center (0.20.0+; before that, set `rotateOriginX` and `rotateOriginY`).

For copies, write a function that returns a group, along with any parts to animate. One object can't be in two places.

## Grid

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
  ...centered,
});
```

Add only the grid to the slide. Each card can still be animated, and animating `items` or `cols` moves cards to their new places. Cells fit their items, including groups without a size, unless `cellWidth` or `cellHeight` is set, and `null` leaves one empty. A grid that takes `rows` and an `objects` function is the older kind, which is now `Grid.cells`.

`Row([icon, label], { gap: 40 })` and `Stack([title, row], { gap: 80, alignX: Alignment.LEFT })` make grids with one row or column, and take `Grid`'s other options. To animate the gap, use a `Row`'s `gapX` or a `Stack`'s `gapY`.

## Outline, Spotlight, and Mask

```typescript
const outline = Outline({ around: card, gap: 30, cornerRadius: 40, strokeColor: red });
const spotlight = Spotlight({ around: [card, label], gap: 40 });
const reveal = Mask([photo], { x: 200, y: 200, width: 0, height: 900 }); // Animate its width

animations: [Draw(outline), Animate(outline, { around: label }), FadeIn(spotlight)];
```

`Outline` is a box around objects, and `Spotlight` dims everything else that's earlier in `objects`. Both follow what they're around (0.20.0+). For another area, like part of a photo, give them `x`, `y`, `width`, and `height` instead. `Mask` shows only what's inside it, and its children keep their slide coordinates.

## On every slide (0.20.0+)

```typescript
Presentation({
  title: "Planets",
  background: [logo],
  foreground: ({ slideNumber, slideCount }) => [
    Text(`${slideNumber} / ${slideCount}`, { x: 3640, y: 1960, anchor: Anchor.BOTTOM_RIGHT }),
  ],
  slides,
});
```

They're drawn behind and in front of each slide's own objects. A slide's own `background` or `foreground` replaces it, and `null` leaves it out, like on a title slide.

## Custom objects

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
Animate(meter, { value: 0.9 });
```

`draw` must give the same result for the same properties, so don't use randomness. Its second argument has:

- `boundsAround(objects)`, the box around objects elsewhere on the slide, to follow them (0.20.0+). List the properties that hold them in `references`.
- `boundsOf(object)`, for laying out objects that `draw` makes.
- `measureText(text)` and `slideSize`.
