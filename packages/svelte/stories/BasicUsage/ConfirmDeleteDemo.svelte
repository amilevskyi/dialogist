<script lang="ts">
  import { basicUsageCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
  import { useDialog } from '../../src/index.js';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import DemoButton from '../shared/DemoButton.svelte';
  import DemoLayout from '../shared/DemoLayout.svelte';
  import DemoOutput from '../shared/DemoOutput.svelte';
  import StoryHeader from '../shared/StoryHeader.svelte';
  import { createDemoResult } from '../shared/demo-result.svelte.js';
  import ConfirmDeleteDialog from './ConfirmDeleteDialog.svelte';

  const { open } = useDialog();
  const demo = createDemoResult();

  async function handleClick() {
    const confirmed = await open<boolean, { close: (value: boolean) => void }>(
      (close) => ({ component: ConfirmDeleteDialog, props: { close } }),
      { className: 'dg-dialog' },
    );
    demo.setResult(confirmed);
  }

  const CODE = `const { open } = useDialog();

const confirmed = await open<boolean, { close: (value: boolean) => void }>(
  (close) => ({ component: ConfirmDeleteDialog, props: { close } }),
  { className: 'dg-dialog' },
);`;
</script>

<DemoLayout>
  <StoryHeader title={basicUsageCopy.title} subtitle={basicUsageCopy.subtitle} />
  <DemoButton onclick={handleClick}>Delete item…</DemoButton>
  <DemoOutput>{demo.result}</DemoOutput>
  <CodeBlock code={CODE} />
</DemoLayout>
