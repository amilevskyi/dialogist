import { closeAnimationsCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { createDialogHost } from '../src/index.js';
import { createCodeBlock, createDemoLayout, renderResult } from './story-utils.js';

const STYLE_ID = 'dialogist-close-animations-demo-style';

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

interface CloseAnimationsArgs {
  animationStrategy: 'js-gate' | 'css-native';
}

const meta: Meta<CloseAnimationsArgs> = {
  title: 'Core/CloseAnimations',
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
  render: (args) => {
    ensureDemoStyles();
    const { container, button, output } = createDemoLayout(
      'Open animated dialog',
      closeAnimationsCopy.title,
      closeAnimationsCopy.subtitle,
    );
    const host = createDialogHost();

    button.addEventListener('click', async () => {
      const result = await host.open<string>(
        (controller) => {
          controller.element.classList.add('dialogist-animated', 'dg-dialog');
          controller.element.innerHTML = `
            <h2>Animated dialog</h2>
            <p>Strategy: <code>${args.animationStrategy}</code>. Close with the button, Escape, or a
            backdrop click — the exit transition always gets to finish first.</p>
            <div class="dg-actions">
              <button type="button" class="dg-btn dg-btn-primary" data-action="close">Close</button>
            </div>
          `;
          controller.element
            .querySelector('[data-action="close"]')
            ?.addEventListener('click', () => controller.close('closed via button'));
        },
        { animationStrategy: args.animationStrategy },
      );
      renderResult(output, result);
    });

    container.append(
      createCodeBlock(`const host = createDialogHost();

// 'js-gate' (default): intercepts the native cancel event, waits for your
// own CSS transition/animation to finish, then calls the real close().
// 'css-native': calls close() immediately — pair it with @starting-style +
// transition-behavior: allow-discrete, and the browser handles the rest.
await host.open(
  (controller) => {
    controller.element.classList.add('my-animated-dialog');
  },
  { animationStrategy: '${args.animationStrategy}' },
);`),
    );

    return container;
  },
};
