import type { DialogOptions } from '@dialogist/core';
import { type JSX, useContext } from 'solid-js';
import { render } from 'solid-js/web';
import { DialogHostContext } from './dialog-provider.js';

export interface UseDialogResult {
  open<T>(
    content: (close: (value: T) => void) => JSX.Element,
    options?: DialogOptions,
  ): Promise<T | undefined>;
}

export function useDialog(): UseDialogResult {
  const host = useContext(DialogHostContext);
  if (!host) {
    throw new Error('useDialog() must be used within a <DialogProvider>.');
  }

  const open = <T>(
    content: (close: (value: T) => void) => JSX.Element,
    options?: DialogOptions,
  ) => {
    let dispose: (() => void) | undefined;

    const promise = host.open<T>((controller) => {
      dispose = render(() => content((value: T) => controller.close(value)), controller.element);
    }, options);

    return promise.finally(() => {
      dispose?.();
    });
  };

  return { open };
}
