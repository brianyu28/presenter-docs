# Advanced

## 3D scenes (0.10.0+)

Run `npm install three`, then add the 3D renderers in `src/main.ts`:

```typescript
import { BrowserCanvasRenderer } from "presenter";
import { getThreeObjectRenderers } from "presenter/3d";
import { presentation } from "./presentation";

const renderer = new BrowserCanvasRenderer({
  presentation,
  objectRenderers: { ...(await getThreeObjectRenderers(presentation)) },
});
renderer.present();
```

A `ThreeScene` is an object on a slide, and what's inside it is animated like anything else:

```typescript
import { ThreeBox, ThreeModel, ThreeModelNode, ThreeScene, ThreeSphere } from "presenter/3d";

const box = ThreeBox({ width: 2, height: 1, depth: 1, color: blue, rotationY: 30 });
const scene = ThreeScene([box], { width: 3840, height: 2160, cameraZ: 6, cameraY: 1 });

// In animations:
Animate(box, { rotationY: 210 }, { duration: 1500, easing: Easing.CUBIC });
```

- Inside a scene, units are 3D units rather than pixels, `y` points up, and rotations are in degrees. The camera starts at `cameraZ: 5`, looking at the origin.
- `ThreeModel({ src: "/models/house.glb" })` loads a model from `public/`. Set `debugNames: true` to log the names of its parts, then animate them with `ThreeModelNode({ name })` and `ThreeModelMaterial({ name })`, passed as the model's `nodes` and `materials`.
- `ThreePresenterGroup(objects, { width, height, textureWidth, textureHeight })` shows ordinary objects on a surface in 3D.

## Web content on a slide

`IFrame` and `ScreenCapture` go in a slide's `extras`, not its `objects`. They're shown on top of everything else and are left out of exports:

```typescript
Slide({
  objects: [title],
  extras: [IFrame({ url: "https://example.com", x: 400, y: 500, width: 3000, height: 1500, scale: 2 })],
});
```

`SlideWebExtra({ setup })` adds any HTML element. Use `document` only inside `setup`.

## Presenting

Useful to tell the user when handing off a deck:

- Space or → advances, and ← goes back. Hold Shift to skip whole slides.
- The backtick key opens the navigator, with speaker notes and previews.
- `g`, a slide number, then Enter jumps to a slide. `g`, a name, then Enter jumps to a slide or animation with that `shortcut`.

For how to write speaker notes, see "Speaker notes" in [animation.md](animation.md).

## Accessibility (0.9.3+)

Set `description` on slides, and on objects other than text that carry information, like charts and images. Text is described automatically.

## Tuning a value by eye (0.9.0+)

`Variable` returns a number that can be adjusted with a slider in the browser:

```typescript
const gap = Variable({ name: "Gap", min: 0, max: 400, default: 120, increment: 10 });
```

Offer it when the user wants to fine-tune something themselves, and replace it with a plain number once they've chosen.

## Sharing a theme between presentations

```bash
npm create presenter my-library -- --lib              # Built for npm
npm create presenter my-library -- --lib --source     # Only for your own presentations
npm create presenter my-talk -- --theme ./my-library  # A presentation that uses it
```

Before building from scratch, ask whether the user has a library, or look for one in the dependencies of their other presentations. If a project already uses one, prefer its components. These options need the version of `create-presenter` from 0.11.0 or later, which is what `npm create presenter` uses by default.
