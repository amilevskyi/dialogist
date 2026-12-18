<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children?: Snippet;
    onclick?: (event: MouseEvent) => void;
  }

  let { children, onclick }: Props = $props();
</script>

<button type="button" class="dg-btn dg-btn-primary" {onclick}>
  {@render children?.()}
</button>
