import type { DialogOptions } from '@dialogist/core';
import { type Component, getContext, mount, unmount } from 'svelte';
import { DIALOG_HOST_KEY, type DialogHost } from './context.js';

export interface DialogContent<Props extends Record<string, unknown> = Record<string, unknown>> {
  component: Component<Props>;
  props?: Props;
}

export interface UseDialogResult {
  open<T, Props extends Record<string, unknown> = Record<string, unknown>>(
    content: (close: (value: T) => void) => DialogContent<Props>,
    options?: DialogOptions,
  ): Promise<T | undefined>;
}

export function useDialog(): UseDialogResult {
  const host = getContext<DialogHost | undefined>(DIALOG_HOST_KEY);
  if (!host) {
    throw new Error('useDialog() must be used within a <DialogProvider>.');
  }

  const open = <T, Props extends Record<string, unknown> = Record<string, unknown>>(
    content: (close: (value: T) => void) => DialogContent<Props>,
    options?: DialogOptions,
  ) => {
    let instance: Record<string, unknown> | undefined;

    const promise = host.open<T>((controller) => {
      const { component, props } = content((value: T) => controller.close(value));
      instance = mount(component, { target: controller.element, props: props ?? {} });
    }, options);

    return promise.finally(() => {
      if (instance) {
        unmount(instance);
      }
    });
  };

  return { open };
}
