import {
  unsupportedWithCallbackCopy,
  unsupportedWithoutHandlerCopy,
} from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { defineComponent, type PropType, ref, type VNodeChild } from 'vue';
import { DialogProvider, useDialog } from '../src/index.js';
import { CodeBlock, DemoButton, DemoLayout, DemoOutput, StoryHeader } from './story-utils.js';

const meta: Meta = {
  title: 'Vue/Unsupported',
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

const OpenButton = defineComponent({
  name: 'OpenButton',
  props: {
    label: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    output: { type: null as unknown as PropType<VNodeChild>, required: true },
    code: { type: String, required: true },
  },
  setup(props) {
    const { open } = useDialog();

    function handleClick() {
      withSimulatedUnsupportedEnvironment(() => {
        open(() => <span />);
      });
    }

    return () => (
      <DemoLayout>
        <StoryHeader title={props.title} subtitle={props.subtitle} />
        <DemoButton onClick={handleClick}>{props.label}</DemoButton>
        <DemoOutput label="Status">{props.output}</DemoOutput>
        <CodeBlock code={props.code} />
      </DemoLayout>
    );
  },
});

const WithCallbackDemo = defineComponent({
  name: 'WithCallbackDemo',
  setup() {
    const output = ref<VNodeChild>([
      'This story simulates a browser without ',
      <code key="show-modal">&lt;dialog&gt;.showModal()</code>,
      ' support to demonstrate the onUnsupported escape hatch — it never opens a real dialog.',
    ]);

    return () => (
      // Nests a second, differently-configured DialogProvider inside the
      // global one from preview.tsx — only this subtree sees onUnsupported.
      <DialogProvider
        onUnsupported={(support) => {
          output.value = `onUnsupported called with: ${JSON.stringify(support)}`;
        }}
      >
        <OpenButton
          label="Open dialog (simulated unsupported env)"
          title={unsupportedWithCallbackCopy.title}
          subtitle={unsupportedWithCallbackCopy.subtitle}
          output={output.value}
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
  },
});

export const WithOnUnsupportedCallback: Story = {
  render: () => <WithCallbackDemo />,
};

const WithoutHandlerDemo = defineComponent({
  name: 'WithoutHandlerDemo',
  setup() {
    const { open } = useDialog();
    const output = ref(
      'This host has no onUnsupported handler — opening it in an unsupported environment throws.',
    );

    function handleClick() {
      withSimulatedUnsupportedEnvironment(() => {
        try {
          open(() => <span />);
        } catch (error) {
          output.value = `Threw: ${(error as Error).message}`;
        }
      });
    }

    return () => (
      <DemoLayout>
        <StoryHeader
          title={unsupportedWithoutHandlerCopy.title}
          subtitle={unsupportedWithoutHandlerCopy.subtitle}
        />
        <DemoButton onClick={handleClick}>Open dialog (throws)</DemoButton>
        <DemoOutput label="Status">{output.value}</DemoOutput>
        <CodeBlock
          code={`const { open } = useDialog();

// No onUnsupported handler: open() throws synchronously in an unsupported
// environment instead of silently doing nothing.
try {
  open(() => <span />);
} catch (error) {
  console.error(error.message);
}`}
        />
      </DemoLayout>
    );
  },
});

export const WithoutOnUnsupportedHandler: Story = {
  render: () => <WithoutHandlerDemo />,
};
