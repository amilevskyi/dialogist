import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library';
import { createSignal } from 'solid-js';
import { describe, expect, it } from 'vitest';
import { DialogProvider } from './dialog-provider.js';
import { useDialog } from './use-dialog.js';

function Harness() {
  const { open } = useDialog();
  const [result, setResult] = createSignal('pending');

  const handleOpen = async () => {
    const value = await open<string>(
      (close) => (
        <button type="button" onClick={() => close('confirmed')}>
          Confirm
        </button>
      ),
      // avoids waiting on the js-gate default's animation/fallback timer in tests
      { animationStrategy: 'css-native' },
    );
    setResult(value ?? 'dismissed');
  };

  return (
    <div>
      <button type="button" onClick={handleOpen}>
        Open
      </button>
      <output>{result()}</output>
    </div>
  );
}

describe('useDialog', () => {
  it('resolves with the value passed to close(), and unmounts the content', async () => {
    render(() => (
      <DialogProvider>
        <Harness />
      </DialogProvider>
    ));

    fireEvent.click(screen.getByText('Open'));
    await screen.findByText('Confirm');

    fireEvent.click(screen.getByText('Confirm'));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('confirmed'));
    expect(screen.queryByText('Confirm')).not.toBeInTheDocument();
  });

  it('resolves with undefined when the dialog is dismissed (e.g. backdrop click)', async () => {
    render(() => (
      <DialogProvider>
        <Harness />
      </DialogProvider>
    ));

    fireEvent.click(screen.getByText('Open'));
    await screen.findByText('Confirm');

    const dialog = document.querySelector('dialog');
    expect(dialog).not.toBeNull();

    // Dispatching directly on the dialog element itself makes
    // `event.target === dialog`, exactly like a real backdrop click.
    fireEvent.click(dialog as HTMLDialogElement);

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('dismissed'));
  });

  it('throws when used outside a DialogProvider', () => {
    function Bare() {
      useDialog();
      return null;
    }

    expect(() => render(() => <Bare />)).toThrowError(/DialogProvider/);
  });
});
