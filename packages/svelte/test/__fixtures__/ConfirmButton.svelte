<script lang="ts">
  interface Props {
    close: (value: string) => void;
  }

  let { close }: Props = $props();
</script>

<button type="button" onclick={() => close('confirmed')}>Confirm</button>
