import type { Meta, StoryObj } from '@storybook/svelte-vite';
import WithCallbackDemo from './Unsupported/WithCallbackDemo.svelte';
import WithoutHandlerDemo from './Unsupported/WithoutHandlerDemo.svelte';

const meta: Meta = {
  title: 'Svelte/Unsupported',
};

export default meta;

type Story = StoryObj;

export const WithOnUnsupportedCallback: Story = {
  render: () => ({ Component: WithCallbackDemo }),
};

export const WithoutOnUnsupportedHandler: Story = {
  render: () => ({ Component: WithoutHandlerDemo }),
};
