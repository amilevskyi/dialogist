import { act, render, screen, waitFor } from '@testing-library/preact';
import { useState } from 'preact/hooks';
import { describe, expect, it } from 'vitest';
import { DialogProvider } from './dialog-provider.js';
import { useDialog } from './use-dialog.js';

function Harness() {
  const { open } = useDialog();
  const [result, setResult] = useState('pending');

  return (
    <div>
      <button
        type="button"
        onClick={async () => {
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
        }}
      >
        Open
      </button>
      <output>{result}</output>
    </div>
  );
}

describe('useDialog', () => {
  it('resolves with the value passed to close(), and unmounts the content', async () => {
    render(
      <DialogProvider>
        <Harness />
      </DialogProvider>,
    );

    await act(async () => {
      screen.getByText('Open').click();
    });
    expect(screen.getByText('Confirm')).toBeInTheDocument();

    act(() => {
      screen.getByText('Confirm').click();
    });

    // Preact's own render scheduling runs the actual DOM update as a
    // microtask outside of `act()`'s synchronous flush, so poll for it
    // instead of asserting immediately.
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('confirmed'));
    expect(screen.queryByText('Confirm')).not.toBeInTheDocument();
  });

  it('resolves with undefined when the dialog is dismissed (e.g. backdrop click)', async () => {
    render(
      <DialogProvider>
        <Harness />
      </DialogProvider>,
    );

    await act(async () => {
      screen.getByText('Open').click();
    });

    const dialog = document.querySelector('dialog');
    expect(dialog).not.toBeNull();

    // Dispatching directly on the dialog element itself makes
    // `event.target === dialog`, exactly like a real backdrop click.
    act(() => {
      dialog?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('dismissed'));
  });

  it('throws when used outside a DialogProvider', () => {
    function Bare() {
      useDialog();
      return null;
    }

    expect(() => render(<Bare />)).toThrowError(/DialogProvider/);
  });
});
