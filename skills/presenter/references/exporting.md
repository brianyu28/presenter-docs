# Exporting

```bash
npm install skia-canvas            # Needed for every export
npm install pptxgenjs              # For PowerPoint

npx presenter export pdf           # A page per key build
npx presenter export powerpoint    # Editable text and shapes, without animations
npx presenter export images        # --format png, jpeg, webp, or svg
npx presenter export notes         # Speaker notes beside images. A PDF if `typst` is installed
npx presenter export video         # MP4 with the soundtrack. Needs ffmpeg
npx presenter export frames
```

Files are saved to `exports/`, named after the presentation's `title`. `--output` changes that. For notes, a path ending in `.pdf` saves the PDF there. With pnpm, allow `skia-canvas` to run its install script.

**Each slide is exported once, after its final build, unless others are marked with `isKey`.** See "Builds in exports" in [animation.md](animation.md). Then open the file and check its pages.

- Only installed fonts are used. See "Fonts" in [text.md](text.md).
- 3D scenes need Chrome.
- A `WebView` or `ScreenCapture` shows its `poster`, or nothing without one.
- A `Video` is its `poster`, or a frame of it, which needs ffmpeg. In PowerPoint, it plays when clicked (0.20.0+).
- PDFs and PowerPoint files keep links, unless `links: false` is in the settings below.

Defaults go in `presenter.config.ts`:

```typescript
import type { ExportConfig } from "presenter/export";

export default { author: "Name", outputDirectory: "exports" } satisfies ExportConfig;
```

## Videos

```bash
npx presenter export video --width 960 --slides 2-3        # A quick check
npx presenter export video --fps 29.97 --from 1:30 --to 2:05
```

Full-size videos are slow, so don't export one just to check slides. Presentations with a `soundtrack` or slide `duration`s play in real time, and `--from` and `--to` only work for those. In others, builds play in turn, and `--hold` sets how many frames to stay on each.
