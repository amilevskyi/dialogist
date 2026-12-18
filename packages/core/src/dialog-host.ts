import { attachAnimatedClose } from './animated-close.js';
import { checkSupport } from './support.js';
import type {
  DialogController,
  DialogHostOptions,
  DialogOptions,
  DialogRenderer,
} from './types.js';
import { withResolvers } from './with-resolvers.js';

export interface DialogHost {
  open<T>(render: DialogRenderer<T>, options?: DialogOptions): Promise<T | undefined>;
  closeAll(): void;
}

export function createDialogHost(hostOptions: DialogHostOptions = {}): DialogHost {
  const registry = new Map<string, { dismiss: () => void }>();
  let nextId = 0;

  function open<T>(render: DialogRenderer<T>, options: DialogOptions = {}): Promise<T | undefined> {
    const support = checkSupport();
    if (!support.isFullySupported) {
      if (!hostOptions.onUnsupported) {
        throw new Error(
          'dialogist: this environment does not support <dialog>.showModal() and/or ' +
            'Promise.withResolvers(). Pass onUnsupported to createDialogHost() to handle this case.',
        );
      }
      hostOptions.onUnsupported(support);
      return Promise.resolve(undefined);
    }

    const {
      closeOnBackdropClick = true,
      closeOnEscape = true,
      className,
      onBeforeClose,
      animationStrategy = 'js-gate',
    } = options;

    const id = `dialogist-${++nextId}`;
    const dialog = document.createElement('dialog');
    dialog.dataset.dialogistId = id;
    if (className) {
      dialog.className = className;
    }
    document.body.appendChild(dialog);

    const { promise, resolve } = withResolvers<T | undefined>();
    let resolved = false;
    let settling = false;
    let pendingValue: T | undefined;

    const settle = (value: T | undefined) => {
      if (resolved) {
        return;
      }
      resolved = true;
      registry.delete(id);
      resolve(value);
      dialog.remove();
    };

    const finalizeClose = () => {
      if (dialog.open) {
        dialog.close();
      } else {
        // Already closed natively (e.g. a second finalize path) — settle directly.
        settle(pendingValue);
      }
    };

    // A native `cancel` (Escape) is only ever a dismissal. When closeOnEscape is
    // disabled we must stop it before the animated-close listener (added below)
    // gets a chance to react to it, since that listener always intercepts `cancel`.
    if (!closeOnEscape) {
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
      });
    }

    const animated = attachAnimatedClose(dialog, finalizeClose);

    const requestClose = async (value: T | undefined) => {
      if (settling || resolved) {
        return;
      }
      settling = true;
      if (onBeforeClose) {
        const allowed = await onBeforeClose();
        if (!allowed) {
          settling = false;
          return;
        }
      }
      pendingValue = value;
      if (animationStrategy === 'js-gate') {
        animated.runCloseAnimation();
      } else {
        finalizeClose();
      }
    };

    const controller: DialogController<T> = {
      id,
      element: dialog,
      close(value: T) {
        void requestClose(value);
      },
      dismiss() {
        void requestClose(undefined);
      },
    };

    registry.set(id, { dismiss: () => controller.dismiss() });

    dialog.addEventListener('click', (event) => {
      if (closeOnBackdropClick && event.target === dialog) {
        controller.dismiss();
      }
    });

    // Fires on every path that ends in a native dialog.close() — programmatic
    // close/dismiss, Escape, or a consumer calling dialog.close() directly.
    dialog.addEventListener('close', () => {
      settle(pendingValue);
    });

    render(controller);
    dialog.showModal();

    return promise;
  }

  function closeAll() {
    for (const record of registry.values()) {
      record.dismiss();
    }
  }

  return { open, closeAll };
}
