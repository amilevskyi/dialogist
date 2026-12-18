<script lang="ts">
  import { confirmDeleteFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';

  interface Props {
    close: (value: boolean) => void;
  }

  let { close }: Props = $props();
</script>

<div>
  <h2>{confirmDeleteFixture.title}</h2>
  <p>{confirmDeleteFixture.message}</p>
  <div class="dg-actions">
    <button type="button" class="dg-btn dg-btn-outline" onclick={() => close(false)}>
      {confirmDeleteFixture.cancelLabel}
    </button>
    <button type="button" class="dg-btn dg-btn-primary" onclick={() => close(true)}>
      {confirmDeleteFixture.confirmLabel}
    </button>
  </div>
</div>
