import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { attachAnimatedClose } from './animated-close.js';

describe('attachAnimatedClose', () => {
  let dialog: HTMLDialogElement;

  beforeEach(() => {
    dialog = document.createElement('dialog');
    document.body.appendChild(dialog);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    dialog.remove();
  });

  it('sets the closing attribute when the animation starts', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation } = attachAnimatedClose(dialog, onFinalize);

    runCloseAnimation();

    expect(dialog.getAttribute('data-state')).toBe('closing');
    expect(onFinalize).not.toHaveBeenCalled();
  });

  it('finalizes on animationend and removes the closing attribute', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation, isClosing } = attachAnimatedClose(dialog, onFinalize);

    runCloseAnimation();
    dialog.dispatchEvent(new Event('animationend'));

    expect(onFinalize).toHaveBeenCalledTimes(1);
    expect(dialog.hasAttribute('data-state')).toBe(false);
    expect(isClosing).toBe(false);
  });

  it('finalizes on transitionend', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation } = attachAnimatedClose(dialog, onFinalize);

    runCloseAnimation();
    dialog.dispatchEvent(new Event('transitionend'));

    expect(onFinalize).toHaveBeenCalledTimes(1);
  });

  it('finalizes via the fallback timeout when no animation event fires', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation } = attachAnimatedClose(dialog, onFinalize);

    runCloseAnimation();
    expect(onFinalize).not.toHaveBeenCalled();

    vi.advanceTimersByTime(400);
    expect(onFinalize).toHaveBeenCalledTimes(1);
  });

  it('ignores a second runCloseAnimation call while already closing', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation } = attachAnimatedClose(dialog, onFinalize);

    runCloseAnimation();
    runCloseAnimation();
    dialog.dispatchEvent(new Event('animationend'));

    expect(onFinalize).toHaveBeenCalledTimes(1);
  });

  it('intercepts the native cancel event and runs the close animation instead', () => {
    const onFinalize = vi.fn();
    attachAnimatedClose(dialog, onFinalize);

    const cancelEvent = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
    expect(dialog.getAttribute('data-state')).toBe('closing');
  });

  it('respects a custom fallbackTimeoutMs', () => {
    const onFinalize = vi.fn();
    const { runCloseAnimation } = attachAnimatedClose(dialog, onFinalize, {
      fallbackTimeoutMs: 1000,
    });

    runCloseAnimation();
    vi.advanceTimersByTime(400);
    expect(onFinalize).not.toHaveBeenCalled();

    vi.advanceTimersByTime(600);
    expect(onFinalize).toHaveBeenCalledTimes(1);
  });
});
