import { createDialogHost, type DialogHostOptions } from '@dialogist/core';
import { defineComponent, type PropType, provide } from 'vue';
import { DIALOG_HOST_KEY } from './context.js';

export const DialogProvider = defineComponent({
  name: 'DialogProvider',
  props: {
    /** Forwarded to `createDialogHost()`; see `@dialogist/core`'s `DialogHostOptions`. */
    onUnsupported: {
      type: Function as PropType<DialogHostOptions['onUnsupported']>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    // Unlike React/Preact, `setup()` runs exactly once per component
    // instance (it's not re-invoked on every render), so the host is
    // created once here with no useRef-style guard needed.
    const host = createDialogHost({ onUnsupported: props.onUnsupported });
    provide(DIALOG_HOST_KEY, host);

    return () => slots.default?.();
  },
});
