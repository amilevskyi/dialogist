import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkSupport } from './support.js';

describe('checkSupport', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reports full support when both features are present', () => {
    const result = checkSupport();
    expect(result.dialogElement).toBe(true);
    expect(result.withResolvers).toBe(true);
    expect(result.isFullySupported).toBe(true);
  });

  it('reports missing dialog support', () => {
    const original = HTMLDialogElement.prototype.showModal;
    // @ts-expect-error simulating an environment without showModal
    HTMLDialogElement.prototype.showModal = undefined;

    const result = checkSupport();
    expect(result.dialogElement).toBe(false);
    expect(result.isFullySupported).toBe(false);

    HTMLDialogElement.prototype.showModal = original;
  });

  it('reports missing Promise.withResolvers support', () => {
    const original = Promise.withResolvers;
    // @ts-expect-error simulating an environment without Promise.withResolvers
    Promise.withResolvers = undefined;

    const result = checkSupport();
    expect(result.withResolvers).toBe(false);
    expect(result.isFullySupported).toBe(false);

    Promise.withResolvers = original;
  });
});
