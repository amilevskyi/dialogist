import type { Meta, StoryObj } from '@storybook/svelte-vite';
import ConfirmDeleteDemo from './BasicUsage/ConfirmDeleteDemo.svelte';

const meta: Meta = {
  title: 'Svelte/BasicUsage',
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => ({ Component: ConfirmDeleteDemo }),
};
