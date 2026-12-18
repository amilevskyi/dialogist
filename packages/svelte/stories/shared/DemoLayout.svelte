<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
</script>

<div class="dg-page dg-stack">
  {@render children?.()}
</div>
