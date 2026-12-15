# Versions

Check the installed version with `npm ls presenter`. Presenter.js is before 1.0, so minor versions can change things.

| Version | Added                                                                                                       | Before it                                                        |
| ------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 0.12.0  | `presenter edit` command, which needs the `presenter-editor` package                                        | Run `npx presenter-editor`, which works with 0.11.0 and later    |
| 0.11.0  | `Text` `width` (wrapping)                                                                                   | Split lines into rows by hand                                    |
| 0.11.0  | `\n` in text                                                                                                | Use an array of rows                                             |
| 0.11.0  | `TextParagraph`                                                                                             | Use a separate `Text` for each bullet and its text               |
| 0.11.0  | `presenter/markdown`: `Markdown`, `parseMarkdown`                                                           | Use rows of `TextUnit`s                                          |
| 0.11.0  | `autoPlayFirstBuild` on slides                                                                              | The presenter advances once more                                 |
| 0.11.0  | `presenter export` command, `presenter.config.ts`                                                           | Use a script. See [exporting.md](exporting.md)                   |
| 0.11.0  | Console warnings for missing images, animating an object that isn't on the slide, and duplicate `shortcut`s | Check for these yourself                                         |
| 0.10.2  | `isRoundedLineJoin` on `Path`, and hex colors with 3 or 4 digits                                            | Use 6-digit hex colors                                           |
| 0.10.1  | `letterSpacing`                                                                                             |                                                                  |
| 0.10.0  | `presenter/3d`                                                                                              |                                                                  |
| 0.10.0  | `imagePath` on `Image`                                                                                      | Register images in `resources.images` and use `imageId`          |
| 0.9.3   | `description` on slides and objects                                                                         |                                                                  |
| 0.9.2   | `notes` on slides and animations, and `NotesRenderer`                                                       |                                                                  |
| 0.9.2   | `isKey` and `shortcut` on `Show`, `Hide`, and `Pause`                                                       | Use `Update`, or an `Animate` with a `duration` of `0`           |
| 0.9.0   | `Spotlight`, `Variable`                                                                                     | Dim other objects by animating their `opacity`                   |
| 0.8.1   | `subscript` and `superscript`                                                                               | Use a smaller `fontSize`                                         |
| 0.8.0   | Current property names (see below)                                                                          | Use the old names                                                |
| 0.7.5   | `isKey` and `shortcut` on `Update`                                                                          | Set them on an `Animate` with a `duration` of `0`                |
| 0.7.4   | `scaleX`, `scaleY`, `skewX`, and `skewY` on `Group`, and `groupProps` on `Grid`                             | Use `scale`                                                      |
| 0.7.2   | `SVG`                                                                                                       | Use `Image`                                                      |

## Names that changed in 0.8.0

| Object                         | Before 0.8.0                 | 0.8.0 and later              |
| ------------------------------ | ---------------------------- | ---------------------------- |
| `Rectangle`, `Image`           | `rounding`                   | `cornerRadius`               |
| `Rectangle`, `Circle`, `Polygon` | `fill`                     | `fillColor`                  |
| `Rectangle`, `Circle`, `Polygon`, `IFrame` | `borderColor`, `borderWidth` | `strokeColor`, `strokeWidth` |
| `Path`                         | `color`, `fill`              | `strokeColor`, `fillColor`   |

`Line`, `Arrow`, and `Text` still use `color`.

Versions before 0.6.0 have a completely different API that this skill doesn't cover. For those, rely on the project's own code and types.

## Upgrading

Suggest an upgrade if a newer feature would make the work much easier, but let the user decide. When upgrading:

1. Render the deck before and after, and compare the images.
2. From before 0.8.0, rename the properties above. `npx tsc --noEmit` finds them.
3. From before 0.9.4, look closely at text. Its vertical position and line spacing were corrected in 0.9.0, 0.9.1, and 0.9.4, so it may move slightly.
4. From before 0.11.0, install `skia-canvas` and, for PowerPoint, `pptxgenjs`. They're no longer included. Any `\n` in text now starts a new line.
5. From before 0.12.1, check circles that set an `anchor` other than `Anchor.CENTER`. It used to be ignored, so those circles move.
