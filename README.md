# Presenter.js Documentation

This is the documentation website for [Presenter.js](https://github.com/brianyu28/presenter).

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

When releasing a new version of Presenter.js, update the skill along with the docs:

- The newest version that the skill covers, in `SKILL.md`
- New and changed features in `references`, marked with the version that they need, such as **(0.12.0+)**
- The table in `references/versions.md`

To test the skill before deploying, build the site, run `npm run serve`, and install it in another directory with `npx skills add http://localhost:3000`.
