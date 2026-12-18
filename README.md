<img src="packages/shared-storybook-config/assets/logo.png" alt="" width="64" height="64" align="left" />

# dialogist

**`await`-able dialogs for the web.** Open a dialog, get a promise, resolve it with whatever the user decided — built on the native `<dialog>` element, with nothing to polyfill.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-Storybook-ff4785)](https://amilevskyi.github.io/dialogist/)

> **Status: early development.** `@dialogist/core`, `@dialogist/react`, `@dialogist/preact`, `@dialogist/vue`, `@dialogist/svelte`, `@dialogist/solid`, and `@dialogist/angular` are implemented and tested. Nothing is published to npm yet.

<br clear="left" />

```tsx
function DeleteButton() {
  const { open } = useDialog();

  const handleClick = async () => {
    const confirmed = await open<boolean>((close) => (
      <ConfirmDialog
        message="Delete this item?"
        onConfirm={() => close(true)}
        onCancel={() => close(false)}
      />
    ));

    if (confirmed) {
      // ...delete
    }
  };

  return <button onClick={handleClick}>Delete</button>;
}
```

That's it. No dialog-visibility state, no "which dialog is open" reducer, no ref juggling to read back a result — `open()` resolves when the dialog closes, with whatever value you gave it.

## Why

The native `<dialog>` element plus `showModal()` already does the hard part for free: focus trapping, an inert background, `Escape`-to-close, a `::backdrop` to style. What it doesn't give you is a way to get a _result_ back out, or a way to let a CSS exit transition finish before the dialog actually closes (`dialog.close()` is synchronous, so transitions normally get cut off mid-flight). `dialogist` closes exactly that gap, nothing more:

- **Promise in, promise out.** Opening a dialog returns a promise that resolves with whatever value it was closed with (or `undefined` on dismiss — Escape, backdrop click, no result).
- **Animation-aware closing.** A `js-gate` strategy intercepts the close, waits for your `animationend`/`transitionend` (with a safety timeout so nothing ever hangs), _then_ closes for real. Or opt out entirely with `css-native` and drive it yourself via `@starting-style`.
- **Framework-agnostic core, thin adapters.** `@dialogist/core` has zero dependencies and only manages DOM lifecycle — open, close, resolve. Framework packages (React, Preact, Vue, Svelte, Solid, and Angular) just mount your content into it.
- **No polyfills, ever.** Targets modern evergreen browsers (Chrome 114+, Safari 17.4+, Firefox 121+) where `<dialog>` is native. An unsupported environment is handled explicitly via an `onUnsupported` callback you provide — never a silent emulation layer pretending to be the real thing.

## Packages

| Package              | Description                                                                                                          | Status                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `@dialogist/core`    | Framework-agnostic dialog host: lifecycle, backdrop/escape handling, close animations. Zero dependencies.            | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/core)    |
| `@dialogist/react`   | React adapter: `DialogProvider` + `useDialog()` hook.                                                                | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/react)   |
| `@dialogist/preact`  | Preact adapter: same `DialogProvider` + `useDialog()` shape as React's.                                              | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/preact)  |
| `@dialogist/vue`     | Vue adapter: `DialogProvider` + `useDialog()` composable, same shape as React's.                                     | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/vue)     |
| `@dialogist/svelte`  | Svelte adapter: `DialogProvider` + `useDialog()` composable, same shape as React's.                                  | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/svelte)  |
| `@dialogist/solid`   | Solid adapter: `DialogProvider` + `useDialog()` hook, same shape as React's.                                         | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/solid)   |
| `@dialogist/angular` | Angular adapter: `provideDialogHost()` + `injectDialog()`, using DI scoping instead of a `DialogProvider` component. | Implemented, tested, [docs](https://amilevskyi.github.io/dialogist/angular) |

## Usage

```tsx
// React
function App() {
  return (
    <DialogProvider>
      <DeleteButton />
    </DialogProvider>
  );
}
```

```ts
// Framework-agnostic core
import { createDialogHost } from '@dialogist/core';

const host = createDialogHost({
  onUnsupported: (support) => console.warn('dialog unsupported', support),
});

const result = await host.open<string>((controller) => {
  controller.element.innerHTML = `<p>Hello</p>`;
  // ...wire up controller.close(value) / controller.dismiss()
});
```

## Docs

[amilevskyi.github.io/dialogist](https://amilevskyi.github.io/dialogist/) has live, interactive Storybook examples for every implemented package — `BasicUsage`, backdrop behavior, close animations, and the unsupported-environment fallback.

## Monorepo layout

```
dialogist/
├── packages/
│   ├── core/                    # @dialogist/core
│   ├── react/                   # @dialogist/react
│   ├── preact/                  # @dialogist/preact
│   ├── vue/                     # @dialogist/vue
│   ├── svelte/                  # @dialogist/svelte
│   ├── solid/                   # @dialogist/solid
│   ├── angular/                 # @dialogist/angular
│   ├── shared-storybook-config/ # shared theme + fixtures for all Storybook instances
│   └── docs-portal/             # Storybook Composition aggregating all packages
├── pnpm-workspace.yaml
└── package.json
```

Each package that ships UI documentation gets its own independent Storybook instance, rather than one shared multi-framework config — `docs-portal` aggregates them via Storybook Composition, deployed to GitHub Pages on every push to `master`.

## Contributing

Open design questions: a `package.json` exports map for dual ESM+CJS (packages currently ship ESM-only), and release/versioning automation.

## License

[MIT](LICENSE)
