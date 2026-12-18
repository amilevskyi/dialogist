import type { Provider } from '@angular/core';
import { createDialogHost, type DialogHostOptions } from '@dialogist/core';
import { DIALOG_HOST } from './tokens.js';

/**
 * Registers a `DialogHost` for `injectDialog()` to find. Angular's own
 * injector hierarchy already gives "a nested provider shadows the outer one
 * for its subtree" behavior natively — pass this to `bootstrapApplication`'s
 * `providers` for an app-wide host, or to any component's own `providers`
 * array to scope/override it for that component's subtree. Providers are
 * singleton-per-injector and lazily instantiated, so the host is created
 * exactly once per injector with no extra guard needed.
 */
export function provideDialogHost(options?: DialogHostOptions): Provider {
  return {
    provide: DIALOG_HOST,
    useFactory: () => createDialogHost(options),
  };
}
