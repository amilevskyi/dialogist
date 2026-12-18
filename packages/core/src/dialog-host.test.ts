import { afterEach, describe, expect, it, vi } from 'vitest';
import { createDialogHost } from './dialog-host.js';
import type { DialogController } from './types.js';

describe('createDialogHost', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.useRealTimers();
  });

  it('resolves with the value passed to controller.close() (css-native strategy)', async () => {
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;

    const result = host.open<string>(
      (controller) => {
        controllerRef = controller;
      },
      { animationStrategy: 'css-native' },
    );

    controllerRef?.close('done');
    await expect(result).resolves.toBe('done');
  });

  it('resolves with undefined when dismissed', async () => {
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;

    const result = host.open<string>(
      (controller) => {
        controllerRef = controller;
      },
      { animationStrategy: 'css-native' },
    );

    controllerRef?.dismiss();
    await expect(result).resolves.toBeUndefined();
  });

  it('dismisses on backdrop click by default', async () => {
    const host = createDialogHost();
    const result = host.open<string>(() => {}, { animationStrategy: 'css-native' });

    const dialog = document.querySelector('dialog')!;
    // Dispatching directly on the dialog element itself makes it its own
    // event.target, matching what a real backdrop click produces.
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

    await expect(result).resolves.toBeUndefined();
  });

  it('does not dismiss on backdrop click when closeOnBackdropClick is false', async () => {
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;
    const result = host.open<string>(
      (controller) => {
        controllerRef = controller;
      },
      { animationStrategy: 'css-native', closeOnBackdropClick: false },
    );

    const dialog = document.querySelector('dialog')!;
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    // dialog is still open; resolve it explicitly to finish the test
    controllerRef?.close('still-open');
    await expect(result).resolves.toBe('still-open');
  });

  it('settles only once even if close is called twice', async () => {
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;
    const result = host.open<string>(
      (controller) => {
        controllerRef = controller;
      },
      { animationStrategy: 'css-native' },
    );

    controllerRef?.close('first');
    controllerRef?.close('second');

    await expect(result).resolves.toBe('first');
  });

  it('closeAll dismisses every open dialog', async () => {
    const host = createDialogHost();
    const first = host.open<string>(() => {}, { animationStrategy: 'css-native' });
    const second = host.open<string>(() => {}, { animationStrategy: 'css-native' });

    host.closeAll();

    await expect(first).resolves.toBeUndefined();
    await expect(second).resolves.toBeUndefined();
  });

  it('with the default js-gate strategy, settles only after the animation finalizes', async () => {
    vi.useFakeTimers();
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;

    const result = host.open<string>((controller) => {
      controllerRef = controller;
    });

    controllerRef?.close('animated');

    let settled = false;
    result.then(() => {
      settled = true;
    });
    await Promise.resolve();
    expect(settled).toBe(false);

    await vi.advanceTimersByTimeAsync(400);
    await expect(result).resolves.toBe('animated');
  });

  it('calls onUnsupported and never opens a dialog when the environment lacks support', async () => {
    const original = HTMLDialogElement.prototype.showModal;
    // @ts-expect-error simulating an unsupported environment
    HTMLDialogElement.prototype.showModal = undefined;

    const onUnsupported = vi.fn();
    const host = createDialogHost({ onUnsupported });
    const render = vi.fn();

    const result = await host.open(render);

    expect(onUnsupported).toHaveBeenCalledTimes(1);
    expect(render).not.toHaveBeenCalled();
    expect(result).toBeUndefined();

    HTMLDialogElement.prototype.showModal = original;
  });

  it('throws when unsupported and no onUnsupported handler is provided', () => {
    const original = HTMLDialogElement.prototype.showModal;
    // @ts-expect-error simulating an unsupported environment
    HTMLDialogElement.prototype.showModal = undefined;

    const host = createDialogHost();
    expect(() => host.open(() => {})).toThrow();

    HTMLDialogElement.prototype.showModal = original;
  });

  it('honors onBeforeClose, aborting the close when it resolves false', async () => {
    const host = createDialogHost();
    let controllerRef: DialogController<string> | undefined;
    let allow = false;

    const result = host.open<string>(
      (controller) => {
        controllerRef = controller;
      },
      {
        animationStrategy: 'css-native',
        onBeforeClose: () => allow,
      },
    );

    controllerRef?.close('blocked');
    await Promise.resolve();
    await Promise.resolve();

    const dialog = document.querySelector('dialog')!;
    expect(dialog.open).toBe(true);

    allow = true;
    controllerRef?.close('allowed');
    await expect(result).resolves.toBe('allowed');
  });
});
