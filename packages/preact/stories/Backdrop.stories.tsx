import { confirmLogoutFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { backdropCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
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

interface BackdropArgs {
  closeOnBackdropClick: boolean;
}

function BackdropDemo({ closeOnBackdropClick }: BackdropArgs) {
  const { open } = useDialog();
  const { result, setResult } = useDemoResult();

  const handleClick = async () => {
    const value = await open<string>(
      (close) => (
        <div>
          <h2>{confirmLogoutFixture.title}</h2>
          <p>{confirmLogoutFixture.message}</p>
          <p className="dg-output">
            closeOnBackdropClick is {closeOnBackdropClick ? 'enabled' : 'disabled'} — try clicking
            outside the dialog.
          </p>
          <div className="dg-actions">
            <DemoButton onClick={() => close('closed via button')}>Close</DemoButton>
          </div>
        </div>
      ),
      { closeOnBackdropClick, className: 'dg-dialog' },
    );
    setResult(value);
  };

  return (
    <DemoLayout>
      <StoryHeader title={backdropCopy.title} subtitle={backdropCopy.subtitle} />
      <DemoButton onClick={handleClick}>Open dialog</DemoButton>
      <DemoOutput>{result}</DemoOutput>
      <CodeBlock
        code={`const { open } = useDialog();

// closeOnBackdropClick (default true): a click on the backdrop — anywhere
// outside the dialog's own content — dismisses it, resolving with undefined.
await open(
  (close) => <div><h2>Log out?</h2></div>,
  { closeOnBackdropClick: ${closeOnBackdropClick}, className: 'dg-dialog' },
);`}
      />
    </DemoLayout>
  );
}

const meta: Meta<BackdropArgs> = {
  title: 'Preact/Backdrop',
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
  render: (args) => <BackdropDemo {...args} />,
};
