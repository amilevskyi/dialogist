import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import BareUseDialogHarness from './__fixtures__/BareUseDialogHarness.svelte';
import ProviderWithUseDialogHarness from './__fixtures__/ProviderWithUseDialogHarness.svelte';

describe('useDialog', () => {
  it('resolves with the value passed to close(), and unmounts the content', async () => {
    render(ProviderWithUseDialogHarness);

    await fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Confirm')).toBeInTheDocument();

    await fireEvent.click(screen.getByText('Confirm'));

    // The host's open() promise settles as a microtask outside of fireEvent's
    // own tick(), so poll for the resulting DOM update instead of asserting
    // immediately.
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('confirmed'));
    expect(screen.queryByText('Confirm')).not.toBeInTheDocument();
  });

  it('resolves with undefined when the dialog is dismissed (e.g. backdrop click)', async () => {
    render(ProviderWithUseDialogHarness);

    await fireEvent.click(screen.getByText('Open'));

    const dialog = document.querySelector('dialog');
    expect(dialog).not.toBeNull();

    // Dispatching directly on the dialog element itself makes
    // `event.target === dialog`, exactly like a real backdrop click.
    await fireEvent.click(dialog as HTMLDialogElement);

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('dismissed'));
  });

  it('throws when used outside a DialogProvider', () => {
    expect(() => render(BareUseDialogHarness)).toThrowError(/DialogProvider/);
  });
});
