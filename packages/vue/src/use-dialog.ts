import type { DialogOptions } from '@dialogist/core';
import { inject, render, type VNode } from 'vue';
import { DIALOG_HOST_KEY } from './context.js';

export interface UseDialogResult {
  open<T>(
    content: (close: (value: T) => void) => VNode,
    options?: DialogOptions,
  ): Promise<T | undefined>;
}

export function useDialog(): UseDialogResult {
  const host = inject(DIALOG_HOST_KEY);
  if (!host) {
    throw new Error('useDialog() must be used within a <DialogProvider>.');
  }

  const open = <T>(content: (close: (value: T) => void) => VNode, options?: DialogOptions) => {
    let container: HTMLElement | undefined;

    const promise = host.open<T>((controller) => {
      container = controller.element;
      render(
        content((value: T) => controller.close(value)),
        controller.element,
      );
    }, options);

    return promise.finally(() => {
      if (container) {
        render(null, container);
      }
    });
  };

  return { open };
}
