<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children, label = 'Result' }: { children?: Snippet; label?: string } = $props();
</script>

<div class="dg-output">
  <span class="dg-output-label">{label}</span>
  <p class="dg-output-value">{@render children?.()}</p>
</div>
