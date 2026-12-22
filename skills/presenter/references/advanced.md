# Advanced

## 3D

Run `npm install three`.

```typescript
import { ThreeBox, ThreeModel, ThreeScene } from "presenter/3d";

const box = ThreeBox({
  width: 2,
  height: 1,
  depth: 1,
  color: blue,
  rotationY: 30,
});
const scene = ThreeScene([box], {
  width: 3840,
  height: 2160,
  cameraZ: 6,
  cameraY: 1,
});

Animate(box, { rotationY: 210 }, ease(1500)); // Animate what's inside like any object
```

- Units inside a scene are 3D units, `y` points up, and rotations are in degrees. The camera looks at the origin.
- `ThreeModel({ src: "/models/robot.glb" })` loads a model from `public/`. `debugNames: true` logs its parts, which `nodes: [ThreeModelNode({ name })]`, `materials: [ThreeModelMaterial({ name })]`, and `morphs: [ThreeModelMorph({ name, weight })]` make animatable.
- To play a model's own animation, set `clip: "Wave"` and animate `clipTime`, in milliseconds, with linear easing.
- For realistic models, set `shadows: true`, `shadowFloorY: 0`, `environmentLightIntensity: 1`, and `toneMapping: ThreeToneMapping.AGX` on the scene.
- `ThreePresenterGroup(objects, { width, height, textureWidth, textureHeight })` shows ordinary objects on a surface.

## Live polls and phone remotes (0.15.0+)

Set `live: true` in the `BrowserCanvasRenderer` options in `src/main.ts`. `vite.config.ts` needs `plugins: [presenter()]` from `presenter/vite`, which new projects have.

```typescript
import { Choice, Close, Open } from "presenter/live";

const poll = Choice("season", {
  prompt: "What's your favorite season?",
  options: ["Spring", "Summer", "Fall", "Winter"],
});

Slide({
  objects: [poll, Chart({ data: poll.counts, x: 720, y: 480 })],
  animations: [Open(poll), Close(poll)],
});
```

- The input itself draws nothing. Its values, like `poll.counts`, can be given to any object's properties, and update as people answer. `.map(...)` derives others, as in `Text(poll.count.map((n) => n + " votes"))`.
- `NumberInput`, `Scale`, `TextInput`, `Questions`, and `Reactions` work the same way.
- To check slides without an audience, set `live: { sampleData: true }`.
- While presenting, Q shows a QR code to join, and the navigator has one for a phone remote. Phones must be on the same network, unless a relay is deployed: https://presenter.js.org/docs/advanced/relay

## Web content (0.17.0+)

A `WebView` is a box of live HTML, from a `url` or a `mount` function. It animates like a rectangle.

```typescript
const site = WebView({
  url: "https://example.com",
  x: 400,
  y: 500,
  width: 3000,
  height: 1500,
  scale: 2,
  poster: "/site.png",
});

const counter = WebView({
  x: 400,
  y: 500,
  width: 1200,
  height: 400,
  mount: (root, ctx) => {
    root.style.font = "120px sans-serif";
    ctx.onBuild((buildIndex) => (root.textContent = `Build ${buildIndex}`));
    return () => {}; // Optional: stop timers and remove listeners here
  },
});
```

- HTML is measured in the slide's pixels, so set large font sizes, or `scale` to enlarge it all.
- `ctx` also has `buildIndex`, `slideIndex`, `next()`, `previous()`, and `goTo(titleOrIndex)`. Going back gives `onBuild` only the new number, so set the whole state from it.
- It's in front of everything on the canvas. For `layer: "below"`, it's behind, and later objects are drawn over it. That needs a page that isn't transparent.
- It starts when its slide opens, even at `opacity: 0`. To keep it running on the next slide, use the same object or `key` there.
- Exports and the navigator show its `poster`, an image path, instead. Exports leave it out without one.
- A page from a `url` keeps the keyboard once clicked. `releaseKeyboard: true` gives it back when the pointer leaves. Many sites refuse to be embedded, so check that it loads.
- `ScreenCapture({ x, y, width, height })` is a `WebView` that shows a shared window or screen.

Before 0.17.0, use `IFrame` or `ScreenCapture` in a slide's `extras` instead.

## Presenting

Space or → advances, ← goes back, and Shift skips whole slides. The backtick key opens the navigator, with notes and previews. `?` lists every key.

## Slide templates

```typescript
export const TopicSlide = (title: string, slide: Partial<Slide> = {}) =>
  extendSlide(Slide({ title, objects: [Title(title)] }), slide);

TopicSlide("Learning", { objects: [diagram], animations: [FadeIn(diagram)] });
```

`objects` and `animations` are added after the template's, and other properties replace them.

## Sharing a theme

```bash
npm create presenter my-library -- --lib              # A library for several presentations
npm create presenter my-talk -- --theme ./my-library  # A presentation that uses it
npm create presenter my-talks -- --workspace          # A workspace with both
```

If a project uses a library, prefer its components.

## Tuning by eye

`Variable({ name: "Gap", min: 0, max: 400, default: 120, increment: 10 })` is a number with a slider in the browser. Replace it with a plain number once the user has chosen.
