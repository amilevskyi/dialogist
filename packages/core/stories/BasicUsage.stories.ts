import { confirmDeleteFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { basicUsageCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { createDialogHost } from '../src/index.js';
import { createCodeBlock, createDemoLayout, renderResult } from './story-utils.js';

const meta: Meta = {
  title: 'Core/BasicUsage',
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => {
    const { container, button, output } = createDemoLayout(
      'Delete item…',
      basicUsageCopy.title,
      basicUsageCopy.subtitle,
    );
    const host = createDialogHost();

    button.addEventListener('click', async () => {
      const confirmed = await host.open<boolean>(
        (controller) => {
          controller.element.innerHTML = `
            <h2>${confirmDeleteFixture.title}</h2>
            <p>${confirmDeleteFixture.message}</p>
            <div class="dg-actions">
              <button type="button" class="dg-btn dg-btn-outline" data-action="cancel">${confirmDeleteFixture.cancelLabel}</button>
              <button type="button" class="dg-btn dg-btn-primary" data-action="confirm">${confirmDeleteFixture.confirmLabel}</button>
            </div>
          `;
          controller.element
            .querySelector('[data-action="confirm"]')
            ?.addEventListener('click', () => controller.close(true));
          controller.element
            .querySelector('[data-action="cancel"]')
            ?.addEventListener('click', () => controller.close(false));
        },
        { className: 'dg-dialog' },
      );
      renderResult(output, confirmed);
    });

    container.append(
      createCodeBlock(`const host = createDialogHost();

const confirmed = await host.open<boolean>(
  (controller) => {
    controller.element.innerHTML = \`
      <h2>Delete this item?</h2>
      <p>This action can't be undone.</p>
      <div class="dg-actions">
        <button data-action="cancel">Cancel</button>
        <button data-action="confirm">Delete</button>
      </div>
    \`;
    controller.element
      .querySelector('[data-action="confirm"]')
      .addEventListener('click', () => controller.close(true));
    controller.element
      .querySelector('[data-action="cancel"]')
      .addEventListener('click', () => controller.close(false));
  },
  { className: 'dg-dialog' },
);`),
    );

    return container;
  },
};
