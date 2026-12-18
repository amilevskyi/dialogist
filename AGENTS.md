# Agent Instructions

Before analyzing or changing this repository, read and follow
[`CONTRIBUTING.md`](./CONTRIBUTING.md) and [`AI_POLICY.md`](./AI_POLICY.md).
This repo has no separate architecture spec committed alongside the code, so
read the relevant package's source and tests before implementing or changing
behavior — don't assume prior design intent beyond what's actually written
there. The contributor (human or agent) must understand and verify every
submitted change and communicate in their own voice.

## Establish the problem

- Describe the application sequence and the observable failure before fixing a
  bug. Use a user report, a reproduction, or a realistic usage flow. An
  unusual internal state alone does not justify more code.
- Check whether the behavior is supported, already fixed, or addressed by an
  existing issue before proposing a new feature — follow `CONTRIBUTING.md`'s
  guidance to raise an issue first instead of deciding it unilaterally,
  especially for anything touching packaging, versioning, or release
  automation (none of that is settled in this repo yet).
- Keep each change focused on one topic. Assess unrelated findings
  separately.

## Choose the smallest correct change

- Trace the failure to its cause. Check existing state and behavior before
  adding fields, helpers, wrappers, overloads, or dependencies.
- Keep framework-specific corrections in the affected adapter
  (`packages/react`, `packages/preact`, `packages/vue`, `packages/svelte`,
  `packages/solid`, or `packages/angular`) when possible. Do not broaden
  `@dialogist/core`'s types or runtime behavior to accommodate one adapter —
  it's zero-dependency and framework-agnostic by design; every adapter is a
  thin wrapper that mounts content into `controller.element`. Explain why a
  core change is necessary when a local correction cannot work.
- Read the relevant tests before changing behavior. Preserve intentional
  behavior and compatibility. Identify breaking behavior changes even when
  the public signatures stay the same.
- This library targets modern evergreen browsers only (Chrome 114+, Safari
  17.4+, Firefox 121+) and intentionally ships no `<dialog>`/`showModal()`
  polyfills — an unsupported environment goes through the explicit
  `onUnsupported` callback, never a silent emulation shim. Add compatibility
  code only for a demonstrated requirement within that supported set.
- Verify automated review findings against the code and the application
  path. Determine whether each finding is a regression, a pre-existing
  limitation, or a separate feature request before expanding the change.

## Prove bug fixes

- Include a regression test for each claimed fix. The same test must fail
  without the fix because of the defect and pass with it.
- Test observable behavior through the package's own test setup (vitest +
  happy-dom for most adapters; `@dialogist/angular` uses jsdom + vitest 4
  instead — check that package's `vitest.config.ts` before assuming the
  others' setup applies).
- Control the conditions that trigger the defect. Confirm that the selected
  tests actually execute. A setup failure, an invalid import, or an
  unrelated timeout is not regression evidence.
- Keep the baseline test independent of the fix where practical.
- Run the checks in `CONTRIBUTING.md`'s "Verifying your change" section —
  lint, the touched package's tests, and its `build-storybook` — and report
  the actual results. Record a check as pending or unavailable rather than
  claiming it passed without having run it.

## Assess bundle cost

- There is no automated bundle-size CI in this repo. Before adding a
  dependency or meaningfully growing an adapter's source, consider the
  runtime work and bundle growth against the demonstrated benefit —
  `@dialogist/core` is zero-dependency by design, and every framework
  adapter is meant to stay a thin wrapper around it.
- When a change might matter for bundle size, check the actual built output
  (`pnpm --filter @dialogist/<package> run build` and inspect `dist/`)
  rather than guessing, and mention what you checked.
- State when you didn't check bundle impact rather than implying it's
  negligible.

## Check related adapters

- This project has one core and six framework adapters (react, preact, vue,
  svelte, solid, angular). When changing shared behavior, trace it through
  every adapter it applies to, not just the one you started in.
- Some adapters share a closer shape than others — e.g. React and Preact use
  the same Context + `useRef`/hooks pattern; Vue's `setup()` and Solid's
  component-body-runs-once semantics both avoid needing a `useRef`-style
  guard; Svelte and Angular both pass dialog content by component reference
  rather than inline JSX/`h()`. Check the adapter(s) that share your
  change's shape, but don't force two adapters to match implementation
  details where their underlying framework model genuinely differs.
- Check corresponding behavior, public types, JSDoc, and tests in the
  affected adapters.

## Document and report the result

- Update source JSDoc for changed public APIs and behavior. Cover defaults,
  return values, restrictions, and relevant framework differences.
- Update the relevant Storybook story under the package's `stories/`
  directory if the change is user-visible — see `CONTRIBUTING.md`'s
  "Previewing the docs locally" section. This project's stories are its
  documentation; there's no separate docs site to update.
- Report what changed, why it changed, and what was verified (lint, tests,
  `build-storybook`, per package). Distinguish checks run against the
  current code from older results. State pending, failed, or unavailable
  checks explicitly rather than omitting them.
