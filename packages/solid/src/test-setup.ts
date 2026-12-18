import { cleanup } from '@solidjs/testing-library';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

afterEach(cleanup);

/**
 * happy-dom (like jsdom) does not implement `HTMLDialogElement.showModal()` /
 * `close()` to spec (no focus trapping, no `open` attribute toggling, no
 * `close` event dispatch). Stub just enough of that behavior so dialog-host
 * logic can be exercised without relying on a real browser.
 */
if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };

  HTMLDialogElement.prototype.close = function close(
    this: HTMLDialogElement,
    returnValue?: string,
  ) {
    if (!this.hasAttribute('open')) {
      return;
    }
    if (returnValue !== undefined) {
      this.returnValue = returnValue;
    }
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
}
