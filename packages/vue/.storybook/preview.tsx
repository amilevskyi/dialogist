import '@dialogist/shared-storybook-config/docs-theme.css';
import { mountSiteHeader } from '@dialogist/shared-storybook-config/site-header';
import type { Preview } from '@storybook/vue3-vite';
import { h } from 'vue';
import { DialogProvider } from '../src/index.js';

mountSiteHeader('vue');

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        dark: { name: 'Dark', value: '#111827' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' },
  },
  decorators: [
    (story) => ({
      render: () => <DialogProvider>{h(story())}</DialogProvider>,
    }),
  ],
};

export default preview;
