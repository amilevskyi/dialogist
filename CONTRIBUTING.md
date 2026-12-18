# Contributing

## Questions

`dialogist` is a small, early-stage project — there's no dedicated forum. Use [GitHub Issues](https://github.com/amilevskyi/dialogist/issues) for questions about implementation details, help, or support.

## Reporting Issues

If you have found what you think is a bug, first search the [open and closed issues](https://github.com/amilevskyi/dialogist/issues?q=is%3Aissue) to make sure it has not already been reported. When filing one, include a minimal reproduction and say which package(s) — `@dialogist/core`, `@dialogist/react`, `@dialogist/preact`, `@dialogist/vue`, `@dialogist/svelte`, `@dialogist/solid`, `@dialogist/angular` — are affected.

## Suggesting new features

Open an issue before implementing a feature, especially one that touches packaging, versioning, or release automation — none of that is settled in this repo yet, and it shouldn't be decided unilaterally inside a pull request.

## Pull Request Guidelines

- Search [open and closed pull requests](https://github.com/amilevskyi/dialogist/pulls?q=is%3Apr) before starting work to avoid duplicating an existing contribution.
- Keep each pull request focused on one change or topic (one story, one adapter fix, one tooling change). A pull request that bundles unrelated changes is harder to review and may be asked to be split.
- Write a concise description of what changed and why.
- You may use AI tools to help generate code, but you remain responsible for understanding, testing, and verifying every submitted change. Do not submit unreviewed, low-quality, or irrelevant generated code.
- If a pull request (or a large share of it) was produced by an AI agent, say so in the description. This isn't a penalty — it just helps review focus on the right things.

## AI-Assisted Contributions

All contributors must follow the [AI Policy](./AI_POLICY.md) when using AI tools to assist contributions.

## Development

If you have been assigned to fix an issue or develop a new feature, please follow these steps to get started:

- Fork this repository.
- Install dependencies (Node 20+, [pnpm](https://pnpm.io/) — see `package.json`'s `engines`/`packageManager` fields for the exact versions this repo is pinned to):

  ```bash
  pnpm install
  ```

- Build all packages:

  ```bash
  pnpm run build
  ```

- Implement your changes and tests under each package's `src/` directory and its corresponding `*.test.ts(x)` files.
- If your change is user-visible (a new story, a behavior change, a new adapter capability), add or update the relevant Storybook story under that package's `stories/` directory — that's how this project's docs are written, see "Previewing the docs" below.
- Run the checks in [Verifying your change](#verifying-your-change) below before opening a pull request.
- Git stage your changes and commit.
- Submit a PR for review.

### Previewing the docs locally

There's no separate docs site repo — this project's documentation **is** each package's Storybook instance, composed together by `packages/docs-portal`. To preview a package's stories locally:

```bash
pnpm --filter @dialogist/<package> run storybook
```

Each package's dev port is fixed (core: 6006, react: 6007, preact: 6008, vue: 6009, svelte: 6010, solid: 6011, angular: 6012, docs-portal: 6100) — see `shared-storybook-config/site-header.ts`'s `DIALOGIST_FRAMEWORKS` and `docs-portal/.storybook/main.ts`'s `refs` map. To see a change reflected in `docs-portal`'s composed view, run both that package's Storybook and `docs-portal`'s at the same time.

To build the static output the same way CI does (useful for catching build-only issues before pushing):

```bash
pnpm --filter @dialogist/<package> run build-storybook
```

## Releases

Nothing is published to npm yet, and there's no changeset/release-automation tooling in this repo — don't add one unilaterally in a PR; raise an issue first (see "Suggesting new features" above). The one automated pipeline that does exist is docs deployment: every push to `master` rebuilds every package's Storybook and `docs-portal`, and redeploys them to GitHub Pages (`.github/workflows/deploy-pages.yml`).

## Verifying your change

This repo has no CI pipeline for tests/lint/builds yet, so verification before a PR is manual. At minimum, for every package you touched:

```bash
pnpm run lint                                       # Biome, from the repo root — covers every package
pnpm --filter @dialogist/<package> run test         # vitest for that package
pnpm --filter @dialogist/<package> run build-storybook   # catches build-only issues tests won't
```

If your change touches shared code (`shared-storybook-config`, a shared story fixture, the shared CSS/chrome it provides), re-run the above for **every** package, not just the one you were working in — a change there can silently affect all seven adapters at once.

## Test

- Run tests for **all packages**: `pnpm run test` (runs `pnpm -r run test` under the hood).
- Run tests for one package: `pnpm --filter @dialogist/<package> run test`.
- Unlike monorepos that use a cross-package build graph (Nx, Turborepo), there's no inter-package build step tests depend on here — each package's vitest config is self-contained, so running a single package's tests directly inside its own directory works fine too.
