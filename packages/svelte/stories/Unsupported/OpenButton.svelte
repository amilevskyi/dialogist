<script lang="ts">
  import { useDialog } from '../../src/index.js';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import DemoOutput from '../shared/DemoOutput.svelte';
  import Empty from '../shared/Empty.svelte';
  import StoryHeader from '../shared/StoryHeader.svelte';

  interface Props {
    label: string;
    title: string;
    subtitle: string;
    output: string;
    code: string;
  }

  let { label, title, subtitle, output, code }: Props = $props();

  const { open } = useDialog();

  /**
   * Simulates an environment without `HTMLDialogElement.showModal()` support by
   * temporarily removing it before calling `open()`. The support check inside
   * `open()` runs synchronously, so the original method is restored immediately
   * after the call — no real dialog is ever opened, and nothing else on the
   * page is affected.
   */
  function withSimulatedUnsupportedEnvironment(run: () => void): void {
    const original = HTMLDialogElement.prototype.showModal;
    // @ts-expect-error simulating an unsupported environment for this story only
    HTMLDialogElement.prototype.showModal = undefined;
    try {
      run();
    } finally {
      HTMLDialogElement.prototype.showModal = original;
    }
  }
</script>

<div class="dg-page dg-stack">
  <StoryHeader {title} {subtitle} />
  <button
    type="button"
    class="dg-btn dg-btn-outline"
    onclick={() => {
      withSimulatedUnsupportedEnvironment(() => {
        open(() => ({ component: Empty }));
      });
    }}
  >
    {label}
  </button>
  <DemoOutput label="Status">{@html output}</DemoOutput>
  <CodeBlock {code} />
</div>
