# Exporting

## Commands (0.11.0+)

Run from the presentation's directory:

| Command                           | Output                                                    |
| --------------------------------- | --------------------------------------------------------- |
| `npx presenter export pdf`        | A page for each key build                                 |
| `npx presenter export powerpoint` | A slide for each key build, with editable text and shapes |
| `npx presenter export images`     | An image of each key build                                |
| `npx presenter export frames`     | Every frame of every animation                            |
| `npx presenter export video`      | An MP4 of every frame, with the soundtrack **(0.13.0+)**  |
| `npx presenter export notes`      | Speaker notes beside images of each key build             |

Files are saved to `exports/`, and named after the presentation's `title`. New projects also have these as scripts, like `npm run export:pdf`. Options are `--output`, `--author`, `--format` (`png`, `jpeg`, `webp`, or `svg`), `--width` for images, frames, and video **(0.13.0+)**, and the options in [Videos](#videos-0130).

Install what's needed first. These aren't included with Presenter.js:

```bash
npm install skia-canvas            # Every export
npm install skia-canvas pptxgenjs  # PowerPoint
```

- With pnpm, allow `skia-canvas` to run its install script. New projects already do.
- Notes are saved as a Typst document, and also as a PDF if `typst` is installed.
- 3D scenes are drawn with Chrome, which needs to be installed. Set `CHROME_PATH` if it isn't found.
- Videos need [ffmpeg](https://ffmpeg.org). Set `FFMPEG_PATH` if it isn't found.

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

## Videos (0.13.0+)

```bash
npx presenter export video --width 1920 --fps 29.97
npx presenter export video --from 1:30 --to 2:05 --output exports/fix.mp4
npx presenter export frames --slides 2,5-7
```

- A presentation with a `soundtrack` or slide `duration`s plays in real time, with the soundtrack (see "Narrated videos" in [animation.md](animation.md)). Otherwise, each build plays in turn, and `--hold` sets how many frames to stay on each one, 1 by default.
- `--fps` defaults to 30, and accepts rates like `29.97` or `30000/1001`.
- `--slides` takes slide numbers, starting at 1. A video's slides must be next to each other.
- `--from` and `--to` take seconds or `m:ss`, like `83` or `1:23.5`, and only work for presentations that play in real time. A partial video starts with the soundtrack at that time, so it can be placed over the original in a video editor like DaVinci Resolve.
- Exported frames keep their numbers in the whole presentation, so exporting some again replaces just those.
- Ctrl-C stops and keeps what's done. Pressing it again quits.

Videos and frames take a long time at full size, so don't export them just to check slides. Use `--width 960` with `--slides` or `--from` and `--to` for a quick check, or ask the user to watch it in the editor.

### Before 0.13.0

There's no video export. Export frames, then combine them with ffmpeg:

```bash
npx presenter export frames --fps 30 --hold 30 --output frames
ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -pix_fmt yuv420p presentation.mp4
```

## Before 0.11.0

There's no `presenter export` command. Look for scripts in the project's `package.json` or `scripts/` first. Otherwise, use a renderer from `presenter/export` in a script:

```typescript
import { PDFRenderer } from "presenter/export";
import { presentation } from "../src/presentation";

await new PDFRenderer({ presentation, resourcePathPrefix: "public" }).save("slides.pdf");
```

`ImageRenderer`, `PowerPointRenderer`, and `NotesRenderer` **(0.9.2+)** work the same way, though images and notes are saved to a directory. `skia-canvas` and `pptxgenjs` were installed automatically in these versions.
