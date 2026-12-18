import '@analogjs/vitest-angular/setup-zone';
import { setupTestBed } from '@analogjs/vitest-angular/setup-testbed';
import { cleanup } from '@testing-library/angular';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

// Resets TestBed between tests (Angular's own jasmine/jest presets do this
// automatically; vitest has no such preset, so `@analogjs/vitest-angular`'s
// helper wires the equivalent beforeEach/afterEach hooks). zone.js is a
// normal dependency of this adapter (not zoneless-only), so tests run with
// it active rather than the helper's zoneless default — `render()` from
// `@testing-library/angular` waits on zone stability internally, which
// never arrives under zoneless change detection.
setupTestBed({ zoneless: false });

afterEach(() => cleanup());

/**
 * jsdom (like happy-dom) does not implement `HTMLDialogElement.showModal()` /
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
