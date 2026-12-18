import type { DialogOptions } from '@dialogist/core';
import type { ComponentChildren } from 'preact';
import { render } from 'preact';
import { useCallback, useContext } from 'preact/hooks';
import { DialogHostContext } from './dialog-provider.js';

export interface UseDialogResult {
  open<T>(
    content: (close: (value: T) => void) => ComponentChildren,
    options?: DialogOptions,
  ): Promise<T | undefined>;
}

export function useDialog(): UseDialogResult {
  const host = useContext(DialogHostContext);
  if (!host) {
    throw new Error('useDialog() must be used within a <DialogProvider>.');
  }

  const open = useCallback(
    <T>(content: (close: (value: T) => void) => ComponentChildren, options?: DialogOptions) => {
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
    },
    [host],
  );

  return { open };
}
