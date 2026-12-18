import { confirmLogoutFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { backdropCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { defineComponent, type PropType } from 'vue';
import { useDialog } from '../src/index.js';
import {
  CodeBlock,
  DemoButton,
  DemoLayout,
  DemoOutput,
  StoryHeader,
  useDemoResult,
} from './story-utils.js';

interface BackdropArgs {
  closeOnBackdropClick: boolean;
}

const BackdropDemo = defineComponent({
  name: 'BackdropDemo',
  props: {
    closeOnBackdropClick: { type: Boolean as PropType<boolean>, required: true },
  },
  setup(props) {
    const { open } = useDialog();
    const { result, setResult } = useDemoResult();

    async function handleClick() {
      const value = await open<string>(
        (close) => (
          <div>
            <h2>{confirmLogoutFixture.title}</h2>
            <p>{confirmLogoutFixture.message}</p>
            <p class="dg-output">
              closeOnBackdropClick is {props.closeOnBackdropClick ? 'enabled' : 'disabled'} — try
              clicking outside the dialog.
            </p>
            <div class="dg-actions">
              <DemoButton onClick={() => close('closed via button')}>Close</DemoButton>
            </div>
          </div>
        ),
        { closeOnBackdropClick: props.closeOnBackdropClick, className: 'dg-dialog' },
      );
      setResult(value);
    }

    return () => (
      <DemoLayout>
        <StoryHeader title={backdropCopy.title} subtitle={backdropCopy.subtitle} />
        <DemoButton onClick={handleClick}>Open dialog</DemoButton>
        <DemoOutput>{result.value}</DemoOutput>
        <CodeBlock
          code={`const { open } = useDialog();

// closeOnBackdropClick (default true): a click on the backdrop — anywhere
// outside the dialog's own content — dismisses it, resolving with undefined.
await open(
  (close) => <div><h2>Log out?</h2></div>,
  { closeOnBackdropClick: ${props.closeOnBackdropClick}, className: 'dg-dialog' },
);`}
        />
      </DemoLayout>
    );
  },
});

const meta: Meta<BackdropArgs> = {
  title: 'Vue/Backdrop',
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
  render: (args) => <BackdropDemo closeOnBackdropClick={args.closeOnBackdropClick} />,
};
