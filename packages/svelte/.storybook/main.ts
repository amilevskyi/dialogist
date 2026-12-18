import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/svelte-vite';
// Storybook's own builder-vite resolves this package's top-level `vite`
// devDependency (^8.0.0), but vitest.config.ts's vitest (^2.1.8) uses its
// own nested Vite 5 internally — two different Vite majors in the same
// package. @sveltejs/vite-plugin-svelte has no version that supports both,
// so this aliased import brings in a second copy (^7.x, Vite-8-compatible)
// just for Storybook, while the regular `@sveltejs/vite-plugin-svelte`
// import in vitest.config.ts stays on ^4.x for vitest's Vite 5.
import { svelte } from '@sveltejs/vite-plugin-svelte-8';

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  stories: ['../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  async viteFinal(viteConfig) {
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias = {
      ...viteConfig.resolve.alias,
      // Resolve straight to core's source instead of its built dist/, so
      // `storybook dev` works without running `pnpm --filter @dialogist/core
      // run build` first. Vite falls back from a .js import to the sibling
      // .ts file, so core's internal `./foo.js`-style imports still resolve.
      '@dialogist/core': fileURLToPath(new URL('../../core/src/index.ts', import.meta.url)),
    };
    // Unlike SvelteKit, @storybook/svelte-vite does not register
    // @sveltejs/vite-plugin-svelte itself — it only wires up the
    // Svelte-CSF/docgen transforms. Without this, .svelte files reach the
    // bundler unprocessed and fail to parse.
    viteConfig.plugins ??= [];
    viteConfig.plugins.push(svelte());
    return viteConfig;
  },
};

export default config;
