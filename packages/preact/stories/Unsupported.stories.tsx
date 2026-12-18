import {
  unsupportedWithCallbackCopy,
  unsupportedWithoutHandlerCopy,
} from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/preact-vite';
import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { DialogProvider, useDialog } from '../src/index.js';
import { CodeBlock, DemoButton, DemoLayout, DemoOutput, StoryHeader } from './story-utils.js';

const meta: Meta = {
  title: 'Preact/Unsupported',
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

function OpenButton({
  label,
  title,
  subtitle,
  output,
  code,
}: {
  label: string;
  title: string;
  subtitle: string;
  output: ComponentChildren;
  code: string;
}) {
  const { open } = useDialog();

  return (
    <DemoLayout>
      <StoryHeader title={title} subtitle={subtitle} />
      <DemoButton
        onClick={() => {
          withSimulatedUnsupportedEnvironment(() => {
            open(() => null);
          });
        }}
      >
        {label}
      </DemoButton>
      <DemoOutput label="Status">{output}</DemoOutput>
      <CodeBlock code={code} />
    </DemoLayout>
  );
}

function WithCallbackDemo() {
  const [output, setOutput] = useState<ComponentChildren>(
    <>
      This story simulates a browser without <code>&lt;dialog&gt;.showModal()</code> support to
      demonstrate the onUnsupported escape hatch — it never opens a real dialog.
    </>,
  );

  return (
    // Nests a second, differently-configured DialogProvider inside the global
    // one from preview.tsx — only this subtree sees onUnsupported.
    <DialogProvider
      onUnsupported={(support) =>
        setOutput(`onUnsupported called with: ${JSON.stringify(support)}`)
      }
    >
      <OpenButton
        label="Open dialog (simulated unsupported env)"
        title={unsupportedWithCallbackCopy.title}
        subtitle={unsupportedWithCallbackCopy.subtitle}
        output={output}
        code={`<DialogProvider
  onUnsupported={(support) => {
    // Called instead of opening — e.g. HTMLDialogElement.showModal() is missing.
    console.log('unsupported:', support);
  }}
>
  <YourApp />
</DialogProvider>`}
      />
    </DialogProvider>
  );
}

export const WithOnUnsupportedCallback: Story = {
  render: () => <WithCallbackDemo />,
};

function WithoutHandlerDemo() {
  const { open } = useDialog();
  const [output, setOutput] = useState(
    'This host has no onUnsupported handler — opening it in an unsupported environment throws.',
  );

  return (
    <DemoLayout>
      <StoryHeader
        title={unsupportedWithoutHandlerCopy.title}
        subtitle={unsupportedWithoutHandlerCopy.subtitle}
      />
      <DemoButton
        onClick={() => {
          withSimulatedUnsupportedEnvironment(() => {
            try {
              open(() => null);
            } catch (error) {
              setOutput(`Threw: ${(error as Error).message}`);
            }
          });
        }}
      >
        Open dialog (throws)
      </DemoButton>
      <DemoOutput label="Status">{output}</DemoOutput>
      <CodeBlock
        code={`const { open } = useDialog();

// No onUnsupported handler: open() throws synchronously in an unsupported
// environment instead of silently doing nothing.
try {
  open(() => null);
} catch (error) {
  console.error(error.message);
}`}
      />
    </DemoLayout>
  );
}

export const WithoutOnUnsupportedHandler: Story = {
  render: () => <WithoutHandlerDemo />,
};
