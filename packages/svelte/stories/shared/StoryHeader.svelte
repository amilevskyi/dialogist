<script lang="ts">
  /** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
  interface Props {
    title: string;
    subtitle: string;
  }

  let { title, subtitle }: Props = $props();
</script>

<div class="dg-story-header">
  <h2 class="dg-story-title">{title}</h2>
  <p class="dg-story-subtitle">{subtitle}</p>
</div>
