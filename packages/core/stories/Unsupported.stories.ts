import {
  unsupportedWithCallbackCopy,
  unsupportedWithoutHandlerCopy,
} from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { createDialogHost } from '../src/index.js';
import {
  createCodeBlock,
  createDemoLayout,
  createInlineCode,
  setOutputNodes,
  setOutputValue,
} from './story-utils.js';

const meta: Meta = {
  title: 'Core/Unsupported',
};

export default meta;

type Story = StoryObj;

/**
 * Simulates an environment without `HTMLDialogElement.showModal()` support by
 * temporarily removing it before calling `open()`. The support check inside
 * `open()` runs synchronously, so the original method is restored immediately
 * after the call — no real dialog is ever opened, and nothing else on the
 * page is affected.
 */
function withSimulatedUnsupportedEnvironment(run: () => void): void {
  const original = HTMLDialogElement.prototype.showModal;
  // @ts-expect-error simulating an unsupported environment for this story only
  HTMLDialogElement.prototype.showModal = undefined;
  try {
    run();
  } finally {
    HTMLDialogElement.prototype.showModal = original;
  }
}

export const WithOnUnsupportedCallback: Story = {
  render: () => {
    const { container, button, output } = createDemoLayout(
      'Open dialog (simulated unsupported env)',
      unsupportedWithCallbackCopy.title,
      unsupportedWithCallbackCopy.subtitle,
      'Status',
    );
    setOutputNodes(
      output,
      'This story simulates a browser without ',
      createInlineCode('<dialog>.showModal()'),
      ' support to demonstrate the onUnsupported escape hatch — it never opens a real dialog.',
    );

    const host = createDialogHost({
      onUnsupported: (support) => {
        setOutputValue(output, `onUnsupported called with: ${JSON.stringify(support)}`);
      },
    });

    button.addEventListener('click', () => {
      withSimulatedUnsupportedEnvironment(() => {
        host.open(() => {
          // Never reached in this demo: showModal is unsupported, so onUnsupported fires instead.
        });
      });
    });

    container.append(
      createCodeBlock(`const host = createDialogHost({
  onUnsupported: (support) => {
    // Called instead of opening — e.g. HTMLDialogElement.showModal() is missing.
    console.log('unsupported:', support);
  },
});

host.open((controller) => { /* never reached here */ });`),
    );

    return container;
  },
};

export const WithoutOnUnsupportedHandler: Story = {
  render: () => {
    const { container, button, output } = createDemoLayout(
      'Open dialog (throws)',
      unsupportedWithoutHandlerCopy.title,
      unsupportedWithoutHandlerCopy.subtitle,
      'Status',
      'This host has no onUnsupported handler — opening it in an unsupported environment throws.',
    );
    const host = createDialogHost();

    button.addEventListener('click', () => {
      withSimulatedUnsupportedEnvironment(() => {
        try {
          host.open(() => {});
        } catch (error) {
          setOutputValue(output, `Threw: ${(error as Error).message}`);
        }
      });
    });

    container.append(
      createCodeBlock(`const host = createDialogHost();

// No onUnsupported handler: open() throws synchronously in an unsupported
// environment instead of silently doing nothing.
try {
  host.open((controller) => { /* never reached here */ });
} catch (error) {
  console.error(error.message);
}`),
    );

    return container;
  },
};
