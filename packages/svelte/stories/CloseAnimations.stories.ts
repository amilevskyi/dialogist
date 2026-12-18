import type { Meta, StoryObj } from '@storybook/svelte-vite';
import AnimatedCloseDemo from './CloseAnimations/AnimatedCloseDemo.svelte';

interface CloseAnimationsArgs {
  animationStrategy: 'js-gate' | 'css-native';
}

const meta: Meta<CloseAnimationsArgs> = {
  title: 'Svelte/CloseAnimations',
  argTypes: {
    animationStrategy: {
      control: 'radio',
      options: ['js-gate', 'css-native'],
    },
  },
  args: {
    animationStrategy: 'js-gate',
  },
};

export default meta;

type Story = StoryObj<CloseAnimationsArgs>;

export const AnimatedClose: Story = {
  render: (args) => ({ Component: AnimatedCloseDemo, props: args }),
};
