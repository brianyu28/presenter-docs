# Exporting

## Commands (0.11.0+)

Run from the presentation's directory:

| Command                           | Output                                                    |
| --------------------------------- | --------------------------------------------------------- |
| `npx presenter export pdf`        | A page for each key build                                 |
| `npx presenter export powerpoint` | A slide for each key build, with editable text and shapes |
| `npx presenter export images`     | An image of each key build                                |
| `npx presenter export frames`     | Every frame of every animation                            |
| `npx presenter export notes`      | Speaker notes beside images of each key build             |

Files are saved to `exports/`, and named after the presentation's `title`. New projects also have these as scripts, like `npm run export:pdf`. Options are `--output`, `--author`, `--format` (`png`, `jpeg`, `webp`, or `svg`), and for frames, `--fps` and `--hold`.

Install what's needed first. These aren't included with Presenter.js:

```bash
npm install skia-canvas            # Every export
npm install skia-canvas pptxgenjs  # PowerPoint
```

- With pnpm, allow `skia-canvas` to run its install script. New projects already do.
- Notes are saved as a Typst document, and also as a PDF if `typst` is installed.
- 3D scenes are drawn with Chrome, which needs to be installed. Set `CHROME_PATH` if it isn't found.

**By default, each slide is exported once, as it looks after its final build.** For a slide that's a step-by-step diagram, that leaves out every step. Add `isKey: true` to an animation in each build worth its own page. See "Builds in exports" in [animation.md](animation.md).

## Defaults

Add `presenter.config.ts` to the project's root:

```typescript
import type { ExportConfig } from "presenter/export";

export default {
  author: "Name",
  outputDirectory: "exports",
  imageFormat: "png",
} satisfies ExportConfig;
```

## What to check

- **Pages:** open the exported file, and make sure it has the pages you expect.
- **Fonts:** exports only use fonts installed on the computer. See "Fonts" in [text.md](text.md).
- **PowerPoint:** text, images, and common shapes stay editable, while things like rotated groups become images. Text may wrap slightly differently. Animations aren't included.
- **Web content:** `IFrame` and `ScreenCapture` are left out.

## Video

There's no video export. Export frames, then combine them with ffmpeg if the user has it. The folder is named after the presentation's title:

```bash
npx presenter export frames --fps 30 --hold 30 --output frames
ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -pix_fmt yuv420p presentation.mp4
```

`--hold` is how many frames to stay on each build. Frames are large and numerous, so don't export them just to check slides.

## Before 0.11.0

There's no `presenter export` command. Look for scripts in the project's `package.json` or `scripts/` first. Otherwise, use a renderer from `presenter/export` in a script:

```typescript
import { PDFRenderer } from "presenter/export";
import { presentation } from "../src/presentation";

await new PDFRenderer({ presentation, resourcePathPrefix: "public" }).save("slides.pdf");
```

`ImageRenderer`, `PowerPointRenderer`, and `NotesRenderer` **(0.9.2+)** work the same way, though images and notes are saved to a directory. `skia-canvas` and `pptxgenjs` were installed automatically in these versions.
