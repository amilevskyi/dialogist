import { fireEvent, render, screen, waitFor } from '@testing-library/vue';
import { describe, expect, it } from 'vitest';
import { defineComponent, ref } from 'vue';
import { DialogProvider } from './dialog-provider.js';
import { useDialog } from './use-dialog.js';

const Harness = defineComponent({
  name: 'Harness',
  setup() {
    const { open } = useDialog();
    const result = ref('pending');

    async function handleClick() {
      const value = await open<string>(
        (close) => (
          <button type="button" onClick={() => close('confirmed')}>
            Confirm
          </button>
        ),
        // avoids waiting on the js-gate default's animation/fallback timer in tests
        { animationStrategy: 'css-native' },
      );
      result.value = value ?? 'dismissed';
    }

    return () => (
      <div>
        <button type="button" onClick={handleClick}>
          Open
        </button>
        <output>{result.value}</output>
      </div>
    );
  },
});

function renderHarness() {
  return render({
    render: () => (
      <DialogProvider>
        <Harness />
      </DialogProvider>
    ),
  });
}

describe('useDialog', () => {
  it('resolves with the value passed to close(), and unmounts the content', async () => {
    renderHarness();

    await fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Confirm')).toBeInTheDocument();

    await fireEvent.click(screen.getByText('Confirm'));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('confirmed'));
    expect(screen.queryByText('Confirm')).not.toBeInTheDocument();
  });

  it('resolves with undefined when the dialog is dismissed (e.g. backdrop click)', async () => {
    renderHarness();

    await fireEvent.click(screen.getByText('Open'));

    const dialog = document.querySelector('dialog');
    expect(dialog).not.toBeNull();

    // Dispatching directly on the dialog element itself makes
    // `event.target === dialog`, exactly like a real backdrop click.
    await fireEvent.click(dialog as HTMLElement);

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('dismissed'));
  });

  it('throws when used outside a DialogProvider', () => {
    const Bare = defineComponent({
      name: 'Bare',
      setup() {
        useDialog();
        return () => null;
      },
    });

    expect(() => render(Bare)).toThrowError(/DialogProvider/);
  });
});
