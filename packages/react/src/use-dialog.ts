'use client';

import type { DialogOptions } from '@dialogist/core';
import { type ReactNode, useCallback, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { DialogHostContext } from './dialog-provider.js';

export interface UseDialogResult {
  open<T>(
    content: (close: (value: T) => void) => ReactNode,
    options?: DialogOptions,
  ): Promise<T | undefined>;
}

export function useDialog(): UseDialogResult {
  const host = useContext(DialogHostContext);
  if (!host) {
    throw new Error('useDialog() must be used within a <DialogProvider>.');
  }

  const open = useCallback(
    <T>(content: (close: (value: T) => void) => ReactNode, options?: DialogOptions) => {
      let root: ReturnType<typeof createRoot> | undefined;

      const promise = host.open<T>((controller) => {
        root = createRoot(controller.element);
        root.render(content((value: T) => controller.close(value)));
      }, options);

      return promise.finally(() => root?.unmount());
    },
    [host],
  );

  return { open };
}
