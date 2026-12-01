# Contributing to skapp-ui

Thanks for helping improve skapp-ui! This guide covers how to set up the project, add a component and get a pull request merged. By taking part you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

- **Bugs:** search the [existing issues](https://github.com/SkappHQ/skapp-ui/issues) first, then open an issue with steps to reproduce (a Storybook link or a small code sample helps a lot).
- **New components or features:** open an [issue](https://github.com/SkappHQ/skapp-ui/issues/new) or start a [discussion](https://github.com/SkappHQ/skapp-ui/discussions) before writing code, so we can agree on the API first.
- **Questions:** use [Discussions](https://github.com/SkappHQ/skapp-ui/discussions) rather than issues.

## Setup

You need Node.js 22 and npm.

```bash
git clone https://github.com/<your-username>/skapp-ui.git
cd skapp-ui
npm ci
npm run storybook   # http://localhost:6006
```

## Scripts

| Script                    | What it does                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run storybook`       | Starts Storybook for local development                                                                                                                  |
| `npm run build`           | Builds the package into `dist/` (ESM bundle, types and `tailwind.css`) and type-checks the source                                                       |
| `npm run lint`            | Runs ESLint on `src/`                                                                                                                                   |
| `npm run format`          | Formats the whole repository with Prettier. Most existing files aren't formatted yet, so format only your changed files: `npx prettier --write <files>` |
| `npm test`                | Renders every story and runs its `play` interactions in headless Chromium. Run `npx playwright install chromium` once first.                            |
| `npm run build-storybook` | Builds the static Storybook site into `storybook-static/`                                                                                               |

## Branches

- `develop` is the integration branch. Open every pull request against `develop`.
- `main` holds released code. Maintainers merge `develop` into `main` when cutting a release.

Name your branch `<type>/<issue-number>-<short-description>`, for example `feat/42-tooltip-delay` or `fix/57-modal-focus-trap`. Use the same types as commits (below).

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<optional scope>): <description>
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` and `chore`. Use the component name as the scope where it makes sense, for example `fix(Tooltip): keep focus on the trigger after closing`. Mark breaking changes with `!` (`feat(Modal)!: rename onDismiss to onClose`) and explain them in the commit body.

## Adding a component

Components follow [atomic design](https://atomicdesign.bradfrost.com/) and live in `src/components/<level>/<ComponentName>/`, where `<level>` is `atoms`, `molecules`, `organisms` or `templates`. Skapp-branded composites go in `src/components/Skapp/`, and icons go in `src/icons/` and must be exported from `src/icons/index.ts`.

1. **Create the component.** Add `ComponentName.tsx` with typed props and a JSDoc comment on each prop. Style it with Tailwind classes and use the theme tokens from `src/index.css` rather than hard-coded colours where possible.
2. **Export it.** Add `index.ts` in the component folder:

   ```ts
   export { default as ComponentName } from "./ComponentName";
   export type { ComponentNameProps } from "./ComponentName";
   ```

   Then add `export * from "./ComponentName";` to the level's `index.ts` (for example `src/components/atoms/index.ts`).

3. **Write a story.** Add `ComponentName.stories.tsx` with the title `Components/<Level>/<ComponentName>`, a default story and one story per meaningful variant or state. Add a `play` function to test interactions (clicks, keyboard, focus); these run in CI through `npm test`.
   - Use the placeholder images in `src/assets/stories/` for demo media. Don't link to third-party images or fonts.

Stories, `examples/` folders and `src/assets/stories/` are excluded from the published package.

## Pull requests

Open your PR against `develop` and fill in the template. Before asking for a review, check that:

- [ ] `npm run build`, `npm run lint` and `npm test` pass
- [ ] Stories cover the new or changed behaviour
- [ ] Changed files are formatted (`npx prettier --write <files>`)
- [ ] Props are typed and documented, and the component works with the keyboard and has visible focus states
- [ ] Any public API change is intentional and described in the PR
- [ ] The PR is focused on one change and links the issue it resolves (for example `Closes #42`)

CI runs build, lint, format and tests on every pull request. A maintainer will review it, and may ask for changes before merging.
