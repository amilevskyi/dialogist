import type { SupportCheckResult } from './types.js';

export function checkSupport(): SupportCheckResult {
  const dialogElement =
    typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function';
  const withResolvers = typeof Promise.withResolvers === 'function';

  return {
    dialogElement,
    withResolvers,
    get isFullySupported() {
      return dialogElement && withResolvers;
    },
  };
}
