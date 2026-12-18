import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import ProviderWithChildContent from './__fixtures__/ProviderWithChildContent.svelte';

describe('DialogProvider', () => {
  it('renders its children', () => {
    render(ProviderWithChildContent);

    expect(screen.getByText('child content')).toBeInTheDocument();
  });
});
