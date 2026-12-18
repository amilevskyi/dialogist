<script lang="ts">
  import { type DialogHostOptions, createDialogHost } from '@dialogist/core';
  import { setContext, untrack } from 'svelte';
  import type { Snippet } from 'svelte';
  import { DIALOG_HOST_KEY } from './context.js';

  export interface DialogProviderProps {
    children?: Snippet;
    onUnsupported?: DialogHostOptions['onUnsupported'];
  }

  let { children, onUnsupported }: DialogProviderProps = $props();

  // Only the initial onUnsupported matters: the host (and its support check)
  // is created exactly once per DialogProvider instance, the same as the
  // other adapters never re-run their host creation on a later prop change.
  setContext(
    DIALOG_HOST_KEY,
    untrack(() => createDialogHost({ onUnsupported })),
  );
</script>

{@render children?.()}
