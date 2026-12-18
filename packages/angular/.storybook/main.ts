import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/angular-vite';

const config: StorybookConfig = {
  // Deliberately no explicit `framework.options.tsconfig` here: passing one
  // (whether tsconfig.json or tsconfig.storybook.json) makes
  // @analogjs/vite-plugin-angular@3.2.0 compile stories against a resolved
  // "program," which emits empty story modules in both `storybook dev` and
  // `build-storybook` — reproduced and confirmed, not just suspected. Left
  // on auto-discovery (which fails to resolve any tsconfig here, since none
  // lives where it looks, relative to `.storybook/`), the plugin falls back
  // to a permissive per-file transform that correctly compiles every real
  // story file. That fallback has its own narrow bug — seen in
  // `stories/story-utils.ts`.
  framework: '@storybook/angular-vite',
  stories: ['../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  async viteFinal(viteConfig) {
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias = {
      ...viteConfig.resolve.alias,
      // Resolve straight to core's source instead of its built dist/, so
      // `storybook dev`/`build-storybook` work without running `pnpm
      // --filter @dialogist/core run build` first. Vite falls back from a
      // .js import to the sibling .ts file, so core's internal
      // `./foo.js`-style imports still resolve.
      '@dialogist/core': fileURLToPath(new URL('../../core/src/index.ts', import.meta.url)),
    };
    return viteConfig;
  },
};

export default config;
