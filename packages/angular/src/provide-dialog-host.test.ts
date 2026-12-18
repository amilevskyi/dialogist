import { Component } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import { injectDialog } from './inject-dialog.js';
import { provideDialogHost } from './provide-dialog-host.js';

@Component({
  selector: 'dg-test-host',
  standalone: true,
  providers: [provideDialogHost()],
  template: '<p>child content</p>',
})
class HostComponent {
  constructor() {
    // Resolving here proves the DialogHost registered by this component's
    // own `providers` array is visible to injectDialog() in its subtree.
    injectDialog();
  }
}

describe('provideDialogHost', () => {
  it('registers a DialogHost that injectDialog() can find within its subtree', async () => {
    await render(HostComponent);

    expect(screen.getByText('child content')).toBeInTheDocument();
  });
});
