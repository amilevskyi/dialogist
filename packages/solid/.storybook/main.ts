import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from 'storybook-solidjs-vite';
import solid from 'vite-plugin-solid';

const config: StorybookConfig = {
  framework: 'storybook-solidjs-vite',
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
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
    // storybook-solidjs-vite only wires up Storybook-specific transforms
    // (docgen, CSF helpers) — like Svelte's main.ts, it still expects the
    // project's own Vite config to supply the actual JSX compiler plugin.
    viteConfig.plugins ??= [];
    viteConfig.plugins.push(solid());
    return viteConfig;
  },
};

export default config;
