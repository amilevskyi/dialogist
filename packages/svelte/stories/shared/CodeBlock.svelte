<script lang="ts">
  /** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
  interface Props {
    code: string;
  }

  let { code }: Props = $props();
</script>

<div class="dg-code-card">
  <span class="dg-code-label">Code</span>
  <pre class="dg-code-block"><code>{code}</code></pre>
</div>
