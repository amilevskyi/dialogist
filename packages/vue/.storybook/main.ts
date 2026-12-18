import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/vue3-vite';
import vueJsx from '@vitejs/plugin-vue-jsx';

const config: StorybookConfig = {
  framework: '@storybook/vue3-vite',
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
    // @storybook/vue3-vite doesn't register @vitejs/plugin-vue-jsx itself —
    // same note as Svelte's and Solid's main.ts — so .tsx stories need it
    // pushed in manually, or JSX reaches the bundler unprocessed.
    viteConfig.plugins ??= [];
    viteConfig.plugins.push(vueJsx());
    return viteConfig;
  },
};

export default config;
