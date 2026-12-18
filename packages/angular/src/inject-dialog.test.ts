import { Component } from '@angular/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/angular';
import { injectDialog, injectDialogClose } from './inject-dialog.js';
import { provideDialogHost } from './provide-dialog-host.js';

@Component({
  selector: 'dg-confirm-content',
  standalone: true,
  template: '<button type="button" (click)="confirm()">Confirm</button>',
})
class ConfirmContentComponent {
  private readonly close = injectDialogClose<string>();

  confirm(): void {
    this.close('confirmed');
  }
}

@Component({
  selector: 'dg-harness',
  standalone: true,
  providers: [provideDialogHost()],
  template: `
    <button type="button" (click)="openDialog()">Open</button>
    <output>{{ result }}</output>
  `,
})
class HarnessComponent {
  private readonly dialog = injectDialog();
  result = 'pending';

  async openDialog(): Promise<void> {
    const value = await this.dialog.open<string, ConfirmContentComponent>(
      ConfirmContentComponent,
      // avoids waiting on the js-gate default's animation/fallback timer in tests
      { animationStrategy: 'css-native' },
    );
    this.result = value ?? 'dismissed';
  }
}

@Component({
  selector: 'dg-bare',
  standalone: true,
  template: '',
})
class BareComponent {
  constructor() {
    injectDialog();
  }
}

describe('injectDialog', () => {
  it('resolves with the value passed to close(), and detaches the content', async () => {
    await render(HarnessComponent);

    await fireEvent.click(screen.getByText('Open'));
    expect(await screen.findByText('Confirm')).toBeInTheDocument();

    await fireEvent.click(screen.getByText('Confirm'));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('confirmed'));
    expect(screen.queryByText('Confirm')).not.toBeInTheDocument();
  });

  it('resolves with undefined when the dialog is dismissed (e.g. backdrop click)', async () => {
    await render(HarnessComponent);

    await fireEvent.click(screen.getByText('Open'));

    const dialog = document.querySelector('dialog');
    expect(dialog).not.toBeNull();

    // Dispatching directly on the dialog element itself makes
    // `event.target === dialog`, exactly like a real backdrop click.
    await fireEvent.click(dialog as Element);

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('dismissed'));
  });

  it('throws when used outside a provideDialogHost() scope', async () => {
    await expect(render(BareComponent)).rejects.toThrow(/provideDialogHost/);
  });
});
