<script lang="ts">
  import { unsupportedWithoutHandlerCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
  import { useDialog } from '../../src/index.js';
  import Empty from '../shared/Empty.svelte';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import DemoButton from '../shared/DemoButton.svelte';
  import DemoLayout from '../shared/DemoLayout.svelte';
  import DemoOutput from '../shared/DemoOutput.svelte';
  import StoryHeader from '../shared/StoryHeader.svelte';

  const { open } = useDialog();

  let output = $state(
    'This host has no onUnsupported handler — opening it in an unsupported environment throws.',
  );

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

  function handleClick(): void {
    withSimulatedUnsupportedEnvironment(() => {
      try {
        open(() => ({ component: Empty }));
      } catch (error) {
        output = `Threw: ${(error as Error).message}`;
      }
    });
  }

  const code = `const { open } = useDialog();

try {
  await open(() => ({ component: Empty }));
} catch (error) {
  // thrown because this host has no onUnsupported handler
}`;
</script>

<DemoLayout>
  <StoryHeader
    title={unsupportedWithoutHandlerCopy.title}
    subtitle={unsupportedWithoutHandlerCopy.subtitle}
  />
  <DemoButton onclick={handleClick}>Open dialog (throws)</DemoButton>
  <DemoOutput label="Status">{output}</DemoOutput>
  <CodeBlock {code} />
</DemoLayout>
