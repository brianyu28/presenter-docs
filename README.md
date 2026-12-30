# Presenter.js Documentation

This is the documentation website for [Presenter.js](https://github.com/brianyu28/presenter).

## Examples

The examples in `src/examples` are shown on pages exactly as they're written. To format them, run:

```bash
npm run format-examples
```

This uses Prettier, with a plugin in `plugins/oneLineImports.mjs` that keeps each import on one line. In `.prettierrc`, it's only on for examples and for code blocks in `docs` and `tutorial`.

## Agent Skill

The skill in `skills/presenter` teaches AI agents how to use Presenter.js, and can be installed by running:

```bash
npx skills add presenter.js.org
```

To update to the latest version of the skill, run:

```bash
npx skills update presenter
```

Building the site publishes it to `/.well-known/agent-skills/`, using the plugin in `plugins/agentSkills.ts`. If `actions/upload-pages-artifact` is ever updated to v4 or later, set `include-hidden-files: true` so that this directory is still deployed.

When releasing a new version of Presenter.js, update the skill along with the
docs. Agents read it as they work, so keep it short:

- Update the version that it covers, in `SKILL.md`.
- Cover new features briefly in `references`, marked with the version that they
  need, such as **(0.15.0+)**.

To test the skill before deploying, build the site, run `npm run serve`, and install it in another directory with `npx skills add http://localhost:3000`.

## Logo

The logo is drawn with Presenter.js, in `logo/logo.mts`. To save every version of it, run:

```bash
npm run logo
```

The versions that the site uses are saved to `static/img`: `logo.svg`, `logo-dark.svg`, and `favicon.ico`.

Versions to use elsewhere are saved to `logo/images`, which isn't committed:

| File                | Use                               |
| ------------------- | --------------------------------- |
| `logo`, `logo-dark` | Light and dark backgrounds        |
| `logo-square`       | Square icons, on white            |
| `logo-square-dark`  | Square icons, on `#1c1c1c`        |
| `icon.icns`         | A macOS app icon (saved on macOS) |

This needs Node.js 22.18 or later. The script itself isn't deployed.

## Social Card

The social card and the slides at the top of the homepage are also drawn with Presenter.js, in `social-card/social-card.mts`. To update the images in `static/img`, install the [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) font, and run:

```bash
npm run social-card
```

This needs Node.js 22.18 or later. The script itself isn't deployed.
