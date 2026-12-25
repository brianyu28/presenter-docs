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

Animate(box, { rotationY: 210 }, 1500); // Animate what's inside like any object
```

- Units inside a scene are 3D units, `y` points up, and rotations are in degrees. The camera looks at the origin.
- `ThreeModel({ src: "/models/robot.glb" })` loads a model from `public/`. `debugNames: true` logs its parts, which `nodes: [ThreeModelNode({ name })]`, `materials: [ThreeModelMaterial({ name })]`, and `morphs: [ThreeModelMorph({ name, weight })]` make animatable.
- To play a model's own animation, set `clip: "Wave"` and animate `clipTime`, in milliseconds, with linear easing.
- For realistic models, set `shadows: true`, `shadowFloorY: 0`, `environmentLightIntensity: 1`, and `toneMapping: ThreeToneMapping.AGX` on the scene.
- `ThreePresenterGroup(objects, { width, height, textureWidth, textureHeight })` shows ordinary objects on a surface.

## Interactive slides (0.18.0+)

```typescript
const rate = Variable(6, { name: "Rate", min: 0, max: 12, step: 0.5 });

Slide({
  objects: [
    Text(rate, { x: 400, y: 400, format: { suffix: "%" } }),
    Rectangle({ x: 400, y: 700, height: 200, width: rate.map((value) => value * 200) }),
    VariableSlider(rate, { x: 400, y: 1200, width: 1200 }),
  ],
  animations: [Animate(rate, { value: 9 })],
});
```

- A variable can be any property's value. `.map(...)` derives others, and `LiveValue.combine([a, b], (a, b) => a * b)` uses several.
- `rate.set(8)` or `rate.set((current) => current + 1)` changes it, usually from an object's `onClick`, or `onDrag: ({ centerX }) => position.set(centerX)`. Both also get `next()`, `previous()`, and `goTo(titleOrIndex)`, and aren't called while a build plays.
- Give an object with a handler a `description` of what it does, like "Show the answer". An empty one hides it from keyboards and screen readers, for when something else on the slide does the same thing.
- Use one variable for things that change together, rather than setting several.
- The navigator has controls for variables with a `name`, and R resets them all. This is also useful for tuning a value by eye: replace it with a plain number once the user has chosen.
- Before 0.18.0, `Variable({ name, min, max, default, increment })` was only a number with a slider in the browser.

## Live polls and remote control (0.15.0+)

Set `live: true` in the `BrowserCanvasRenderer` options in `src/main.ts`. `vite.config.ts` needs `plugins: [presenter()]` from `presenter/vite`, which new projects have.

```typescript
import { Choice, Close, Open } from "presenter/live";

const poll = Choice("season", {
  prompt: "What is your favorite season?",
  options: ["Spring", "Summer", "Fall", "Winter"],
});

Slide({
  objects: [poll, Chart({ data: poll.counts, x: 720, y: 480 })],
  animations: [Open(poll), Close(poll)],
});
```

- The input itself draws nothing. Its values, like `poll.counts`, can be given to any object's properties, and update as people answer. `.map(...)` derives others, as in `Text(poll.count.map((n) => n + " votes"))`.
- `NumberInput` (`mean`, `median`, `histogram(10)`), `Scale` (`distribution`), `TextInput` (`texts`, `wordCounts`), `Questions` (`top(3)`), and `Reactions` (`totals`) work the same way.
- An input is open only from its `Open` to its `Close` or the end of the slide. For questions or reactions at any time, use `live: { inputs: [questions, reactions] }`.
- Give each input a `sample`, like `{ Spring: 12, Fall: 9 }` or a list of answers, which exports and rendered slides show. In the browser, a live presentation shows real answers unless it has `live: { sampleData: true }`. Remove that before presenting.
- While presenting, Q shows a QR code to join, and the navigator has one for controlling the slides from another device. Devices must be on the same network, unless a relay is deployed: https://presenter.js.org/docs/audience/relay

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
