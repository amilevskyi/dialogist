import type { StorybookConfig } from '@storybook/html-vite';

const isProduction = process.env.NODE_ENV === 'production';
const productionBase = 'https://amilevskyi.github.io/dialogist';

/**
 * Each entry is an independently built & deployed Storybook instance,
 * composed here rather than merged into one builder. Add a new framework's
 * entry here once its package ships its own `.storybook` + Pages subpath —
 * see CLAUDE.md for the convention.
 */
const refs: StorybookConfig['refs'] = {
  core: {
    title: '@dialogist/core',
    url: isProduction ? `${productionBase}/core` : 'http://localhost:6006',
  },
  react: {
    title: '@dialogist/react',
    url: isProduction ? `${productionBase}/react` : 'http://localhost:6007',
  },
  preact: {
    title: '@dialogist/preact',
    url: isProduction ? `${productionBase}/preact` : 'http://localhost:6008',
  },
  vue: {
    title: '@dialogist/vue',
    url: isProduction ? `${productionBase}/vue` : 'http://localhost:6009',
  },
  svelte: {
    title: '@dialogist/svelte',
    url: isProduction ? `${productionBase}/svelte` : 'http://localhost:6010',
  },
  solid: {
    title: '@dialogist/solid',
    url: isProduction ? `${productionBase}/solid` : 'http://localhost:6011',
  },
  angular: {
    title: '@dialogist/angular',
    url: isProduction ? `${productionBase}/angular` : 'http://localhost:6012',
  },
};

const config: StorybookConfig = {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  refs,
};

export default config;
