<script lang="ts">
  import { backdropCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
  import { useDialog } from '../../src/index.js';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import DemoButton from '../shared/DemoButton.svelte';
  import DemoLayout from '../shared/DemoLayout.svelte';
  import DemoOutput from '../shared/DemoOutput.svelte';
  import StoryHeader from '../shared/StoryHeader.svelte';
  import { createDemoResult } from '../shared/demo-result.svelte.js';
  import BackdropDialog from './BackdropDialog.svelte';

  interface Props {
    closeOnBackdropClick: boolean;
  }

  let { closeOnBackdropClick }: Props = $props();

  const { open } = useDialog();
  const demo = createDemoResult();

  async function handleClick() {
    const value = await open<string, { close: (value: string) => void; closeOnBackdropClick: boolean }>(
      (close) => ({ component: BackdropDialog, props: { close, closeOnBackdropClick } }),
      { closeOnBackdropClick, className: 'dg-dialog' },
    );
    demo.setResult(value);
  }

  const code = $derived(`const { open } = useDialog();

const value = await open(
  (close) => ({ component: BackdropDialog, props: { close, closeOnBackdropClick } }),
  { closeOnBackdropClick: ${closeOnBackdropClick}, className: 'dg-dialog' },
);`);
</script>

<DemoLayout>
  <StoryHeader title={backdropCopy.title} subtitle={backdropCopy.subtitle} />
  <DemoButton onclick={handleClick}>Open dialog</DemoButton>
  <DemoOutput>{demo.result}</DemoOutput>
  <CodeBlock {code} />
</DemoLayout>
