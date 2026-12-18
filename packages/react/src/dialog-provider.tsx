'use client';

import { createDialogHost, type DialogHost, type DialogHostOptions } from '@dialogist/core';
import { createContext, type ReactElement, type ReactNode, useRef } from 'react';

export const DialogHostContext = createContext<DialogHost | null>(null);

export interface DialogProviderProps {
  children: ReactNode;
  /** Forwarded to `createDialogHost()`; see `@dialogist/core`'s `DialogHostOptions`. */
  onUnsupported?: DialogHostOptions['onUnsupported'];
}

export function DialogProvider({ children, onUnsupported }: DialogProviderProps): ReactElement {
  const hostRef = useRef<DialogHost | null>(null);
  if (hostRef.current === null) {
    hostRef.current = createDialogHost({ onUnsupported });
  }

  return (
    <DialogHostContext.Provider value={hostRef.current}>{children}</DialogHostContext.Provider>
  );
}
