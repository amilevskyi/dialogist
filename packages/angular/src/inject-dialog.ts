import {
  ApplicationRef,
  type ComponentRef,
  createComponent,
  EnvironmentInjector,
  Injector,
  inject,
  type Type,
} from '@angular/core';
import type { DialogOptions } from '@dialogist/core';
import { DIALOG_CLOSE, DIALOG_HOST } from './tokens.js';

export interface UseDialogOptions<C> extends DialogOptions {
  /** Initial values for the dialog content component's `@Input()`s. */
  inputs?: Partial<C>;
}

export interface UseDialogResult {
  open<T, C>(component: Type<C>, options?: UseDialogOptions<C>): Promise<T | undefined>;
}

/**
 * `inject()`-based composable mirroring the other adapters' `useDialog()`.
 * Dialog content is a real `@Component` class (not an inline closure), so
 * `close` is made available to it via `injectDialogClose()` instead of a
 * constructor/function argument.
 */
export function injectDialog(): UseDialogResult {
  const host = inject(DIALOG_HOST, { optional: true });
  if (!host) {
    throw new Error('injectDialog() must be used within a provideDialogHost() scope.');
  }

  const environmentInjector = inject(EnvironmentInjector);
  const appRef = inject(ApplicationRef);
  const parentInjector = inject(Injector);

  const open = <T, C>(
    component: Type<C>,
    options?: UseDialogOptions<C>,
  ): Promise<T | undefined> => {
    let componentRef: ComponentRef<C> | undefined;
    const { inputs, ...dialogOptions } = options ?? {};

    const promise = host.open<T>((controller) => {
      const elementInjector = Injector.create({
        parent: parentInjector,
        providers: [{ provide: DIALOG_CLOSE, useValue: (value: T) => controller.close(value) }],
      });

      componentRef = createComponent(component, {
        environmentInjector,
        elementInjector,
        hostElement: controller.element,
      });

      if (inputs) {
        for (const [key, value] of Object.entries(inputs)) {
          componentRef.setInput(key, value);
        }
      }

      appRef.attachView(componentRef.hostView);
      // Defensive: tick manually rather than assume zone.js or zoneless.
      appRef.tick();
    }, dialogOptions);

    return promise.finally(() => {
      if (componentRef) {
        appRef.detachView(componentRef.hostView);
        componentRef.destroy();
      }
    });
  };

  return { open };
}

/** For a dialog content component to close itself, e.g. `close = injectDialogClose<boolean>();`. */
export function injectDialogClose<T = unknown>(): (value: T) => void {
  const close = inject(DIALOG_CLOSE, { optional: true });
  if (!close) {
    throw new Error('injectDialogClose() must be used within a dialog opened by injectDialog().');
  }
  return close as (value: T) => void;
}
