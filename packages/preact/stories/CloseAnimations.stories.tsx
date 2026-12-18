import { closeAnimationsCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/preact-vite';
import { useDialog } from '../src/index.js';
import {
  CodeBlock,
  DemoButton,
  DemoLayout,
  DemoOutput,
  StoryHeader,
  useDemoResult,
} from './story-utils.js';

const STYLE_ID = 'dialogist-preact-close-animations-demo-style';

function ensureDemoStyles(): void {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    dialog.dialogist-animated {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: opacity 200ms ease, transform 200ms ease;

      @starting-style {
        opacity: 0;
        transform: translateY(16px) scale(0.98);
      }
    }
    dialog.dialogist-animated[data-state="closing"] {
      opacity: 0;
      transform: translateY(16px) scale(0.98);
    }
    dialog.dialogist-animated::backdrop {
      transition: background-color 200ms ease;
      background-color: rgb(0 0 0 / 0.4);
    }
  `;
  document.head.appendChild(style);
}

ensureDemoStyles();

interface CloseAnimationsArgs {
  animationStrategy: 'js-gate' | 'css-native';
}

function AnimatedCloseDemo({ animationStrategy }: CloseAnimationsArgs) {
  const { open } = useDialog();
  const { result, setResult } = useDemoResult();

  const handleClick = async () => {
    const value = await open<string>(
      (close) => (
        <div>
          <h2>Animated dialog</h2>
          <p>
            Strategy: <code>{animationStrategy}</code>. Close with the button, Escape, or a backdrop
            click — the exit transition always gets to finish first.
          </p>
          <div className="dg-actions">
            <DemoButton onClick={() => close('closed via button')}>Close</DemoButton>
          </div>
        </div>
      ),
      { animationStrategy, className: 'dialogist-animated dg-dialog' },
    );
    setResult(value);
  };

  return (
    <DemoLayout>
      <StoryHeader title={closeAnimationsCopy.title} subtitle={closeAnimationsCopy.subtitle} />
      <DemoButton onClick={handleClick}>Open animated dialog</DemoButton>
      <DemoOutput>{result}</DemoOutput>
      <CodeBlock
        code={`const { open } = useDialog();

// 'js-gate' (default): intercepts the native cancel event, waits for your
// own CSS transition/animation to finish, then calls the real close().
// 'css-native': calls close() immediately — pair it with @starting-style +
// transition-behavior: allow-discrete, and the browser handles the rest.
await open(
  (close) => <div className="my-animated-dialog">...</div>,
  { animationStrategy: '${animationStrategy}' },
);`}
      />
    </DemoLayout>
  );
}

const meta: Meta<CloseAnimationsArgs> = {
  title: 'Preact/CloseAnimations',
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
  render: (args) => <AnimatedCloseDemo {...args} />,
};
