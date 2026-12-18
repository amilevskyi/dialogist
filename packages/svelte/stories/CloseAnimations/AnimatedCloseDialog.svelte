<script lang="ts">
  interface Props {
    close: (value: string) => void;
    animationStrategy: 'js-gate' | 'css-native';
  }

  let { close, animationStrategy }: Props = $props();
</script>

<div>
  <h2>Animated dialog</h2>
  <p>
    Strategy: <code>{animationStrategy}</code>. Close with the button, Escape, or a backdrop click
    — the exit transition always gets to finish first.
  </p>
  <div class="dg-actions">
    <button type="button" class="dg-btn dg-btn-outline" onclick={() => close('closed via button')}>
      Close
    </button>
  </div>
</div>
