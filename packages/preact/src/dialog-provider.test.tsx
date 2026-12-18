import { render, screen } from '@testing-library/preact';
import { describe, expect, it } from 'vitest';
import { DialogProvider } from './dialog-provider.js';

describe('DialogProvider', () => {
  it('renders its children', () => {
    render(
      <DialogProvider>
        <p>child content</p>
      </DialogProvider>,
    );

    expect(screen.getByText('child content')).toBeInTheDocument();
  });
});
