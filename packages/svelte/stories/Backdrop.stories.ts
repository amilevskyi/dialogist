import type { Meta, StoryObj } from '@storybook/svelte-vite';
import BackdropDemo from './Backdrop/BackdropDemo.svelte';

interface BackdropArgs {
  closeOnBackdropClick: boolean;
}

const meta: Meta<BackdropArgs> = {
  title: 'Svelte/Backdrop',
  argTypes: {
    closeOnBackdropClick: { control: 'boolean' },
  },
  args: {
    closeOnBackdropClick: true,
  },
};

export default meta;

type Story = StoryObj<BackdropArgs>;

export const ClickOutsideToClose: Story = {
  render: (args) => ({ Component: BackdropDemo, props: args }),
};
