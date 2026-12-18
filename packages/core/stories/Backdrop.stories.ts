import { confirmLogoutFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { backdropCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { createDialogHost } from '../src/index.js';
import { createCodeBlock, createDemoLayout, renderResult } from './story-utils.js';

interface BackdropArgs {
  closeOnBackdropClick: boolean;
}

const meta: Meta<BackdropArgs> = {
  title: 'Core/Backdrop',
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
  render: (args) => {
    const { container, button, output } = createDemoLayout(
      'Open dialog',
      backdropCopy.title,
      backdropCopy.subtitle,
    );
    const host = createDialogHost();

    button.addEventListener('click', async () => {
      const result = await host.open<string>(
        (controller) => {
          controller.element.innerHTML = `
            <h2>${confirmLogoutFixture.title}</h2>
            <p>${confirmLogoutFixture.message}</p>
            <p class="dg-output">
              closeOnBackdropClick is ${args.closeOnBackdropClick ? 'enabled' : 'disabled'} —
              try clicking outside the dialog.
            </p>
          `;
        },
        { closeOnBackdropClick: args.closeOnBackdropClick, className: 'dg-dialog' },
      );
      renderResult(output, result);
    });

    container.append(
      createCodeBlock(`const host = createDialogHost();

// closeOnBackdropClick (default true): a click on the backdrop — anywhere
// outside the dialog's own content — dismisses it, resolving with undefined.
await host.open(
  (controller) => {
    controller.element.innerHTML = '<h2>Log out?</h2>';
  },
  { closeOnBackdropClick: ${args.closeOnBackdropClick}, className: 'dg-dialog' },
);`),
    );

    return container;
  },
};
