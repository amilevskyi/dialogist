import type { CloseAnimationOptions } from './types.js';

export interface AnimatedClose {
  runCloseAnimation(): void;
  readonly isClosing: boolean;
}

export function attachAnimatedClose(
  dialog: HTMLDialogElement,
  onFinalize: () => void,
  options: CloseAnimationOptions = {},
): AnimatedClose {
  const { closingAttribute = 'data-state', fallbackTimeoutMs = 400 } = options;

  let closing = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

  const onTransitionEnd = (event: Event) => {
    if (event.target === dialog) {
      finalize();
    }
  };

  function finalize() {
    if (!closing) {
      return;
    }
    closing = false;
    if (fallbackTimer !== undefined) {
      clearTimeout(fallbackTimer);
      fallbackTimer = undefined;
    }
    dialog.removeEventListener('animationend', onTransitionEnd);
    dialog.removeEventListener('transitionend', onTransitionEnd);
    dialog.removeAttribute(closingAttribute);
    onFinalize();
  }

  function runCloseAnimation() {
    if (closing) {
      return;
    }
    closing = true;
    dialog.setAttribute(closingAttribute, 'closing');
    dialog.addEventListener('animationend', onTransitionEnd);
    dialog.addEventListener('transitionend', onTransitionEnd);
    fallbackTimer = setTimeout(finalize, fallbackTimeoutMs);
  }

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    runCloseAnimation();
  });

  return {
    runCloseAnimation,
    get isClosing() {
      return closing;
    },
  };
}
