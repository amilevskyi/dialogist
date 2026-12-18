<script lang="ts">
  import { confirmLogoutFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';

  interface Props {
    close: (value: string) => void;
    closeOnBackdropClick: boolean;
  }

  let { close, closeOnBackdropClick }: Props = $props();
</script>

<div>
  <h2>{confirmLogoutFixture.title}</h2>
  <p>{confirmLogoutFixture.message}</p>
  <p class="dg-output">
    closeOnBackdropClick is {closeOnBackdropClick ? 'enabled' : 'disabled'} — try clicking outside
    the dialog.
  </p>
  <div class="dg-actions">
    <button type="button" class="dg-btn dg-btn-outline" onclick={() => close('closed via button')}>
      Close
    </button>
  </div>
</div>
