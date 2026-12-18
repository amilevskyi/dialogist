<script lang="ts">
  import { useDialog } from '../../src/use-dialog.js';
  import ConfirmButton from './ConfirmButton.svelte';

  const { open } = useDialog();
  let result = $state('pending');

  async function handleOpen() {
    const value = await open<string, { close: (value: string) => void }>(
      (close) => ({ component: ConfirmButton, props: { close } }),
      // avoids waiting on the js-gate default's animation/fallback timer in tests
      { animationStrategy: 'css-native' },
    );
    result = value ?? 'dismissed';
  }
</script>

<div>
  <button type="button" onclick={handleOpen}>Open</button>
  <output>{result}</output>
</div>
