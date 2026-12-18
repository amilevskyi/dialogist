import '@dialogist/shared-storybook-config/docs-theme.css';
import { mountSiteHeader } from '@dialogist/shared-storybook-config/site-header';
import type { Preview } from '@storybook/preact-vite';
import { DialogProvider } from '../src/index.js';

mountSiteHeader('preact');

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
    (Story) => (
      <DialogProvider>
        <Story />
      </DialogProvider>
    ),
  ],
};

export default preview;
