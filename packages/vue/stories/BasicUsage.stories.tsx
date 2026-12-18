import { confirmDeleteFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { basicUsageCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { defineComponent } from 'vue';
import { useDialog } from '../src/index.js';
import {
  CodeBlock,
  DemoButton,
  DemoLayout,
  DemoOutput,
  DemoPrimaryButton,
  StoryHeader,
  useDemoResult,
} from './story-utils.js';

const CODE = `const { open } = useDialog();

const confirmed = await open<boolean>(
  (close) => (
    <div>
      <h2>Delete this item?</h2>
      <p>This action can't be undone.</p>
      <div class="dg-actions">
        <DemoButton onClick={() => close(false)}>Cancel</DemoButton>
        <DemoPrimaryButton onClick={() => close(true)}>Delete</DemoPrimaryButton>
      </div>
    </div>
  ),
  { className: 'dg-dialog' },
);`;

const ConfirmDeleteDemo = defineComponent({
  name: 'ConfirmDeleteDemo',
  setup() {
    const { open } = useDialog();
    const { result, setResult } = useDemoResult();

    async function handleClick() {
      const confirmed = await open<boolean>(
        (close) => (
          <div>
            <h2>{confirmDeleteFixture.title}</h2>
            <p>{confirmDeleteFixture.message}</p>
            <div class="dg-actions">
              <DemoButton onClick={() => close(false)}>
                {confirmDeleteFixture.cancelLabel}
              </DemoButton>
              <DemoPrimaryButton onClick={() => close(true)}>
                {confirmDeleteFixture.confirmLabel}
              </DemoPrimaryButton>
            </div>
          </div>
        ),
        { className: 'dg-dialog' },
      );
      setResult(confirmed);
    }

    return () => (
      <DemoLayout>
        <StoryHeader title={basicUsageCopy.title} subtitle={basicUsageCopy.subtitle} />
        <DemoButton onClick={handleClick}>Delete item…</DemoButton>
        <DemoOutput>{result.value}</DemoOutput>
        <CodeBlock code={CODE} />
      </DemoLayout>
    );
  },
});

const meta: Meta = {
  title: 'Vue/BasicUsage',
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <ConfirmDeleteDemo />,
};
