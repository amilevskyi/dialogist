import { createDialogHost, type DialogHost, type DialogHostOptions } from '@dialogist/core';
import { createContext, type JSX } from 'solid-js';

export const DialogHostContext = createContext<DialogHost | null>(null);

export interface DialogProviderProps {
  children: JSX.Element;
  onUnsupported?: DialogHostOptions['onUnsupported'];
}

export function DialogProvider(props: DialogProviderProps): JSX.Element {
  // Unlike React/Preact, a Solid component function body runs exactly once
  // (fine-grained reactivity re-runs only the signals it reads, never the
  // whole function), so this naturally creates the host once per
  // <DialogProvider> instance with no useRef-style guard needed — the same
  // guarantee Vue's setup() gives for the same reason.
  const host = createDialogHost({ onUnsupported: props.onUnsupported });

  return <DialogHostContext.Provider value={host}>{props.children}</DialogHostContext.Provider>;
}
