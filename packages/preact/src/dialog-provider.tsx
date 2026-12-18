import { createDialogHost, type DialogHost, type DialogHostOptions } from '@dialogist/core';
import { type ComponentChildren, createContext, type VNode } from 'preact';
import { useRef } from 'preact/hooks';

export const DialogHostContext = createContext<DialogHost | null>(null);

export interface DialogProviderProps {
  children: ComponentChildren;
  /** Forwarded to `createDialogHost()`; see `@dialogist/core`'s `DialogHostOptions`. */
  onUnsupported?: DialogHostOptions['onUnsupported'];
}

export function DialogProvider({ children, onUnsupported }: DialogProviderProps): VNode {
  const hostRef = useRef<DialogHost | null>(null);
  if (hostRef.current === null) {
    hostRef.current = createDialogHost({ onUnsupported });
  }

  return (
    <DialogHostContext.Provider value={hostRef.current}>{children}</DialogHostContext.Provider>
  );
}
