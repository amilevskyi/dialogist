<script lang="ts">
  import { closeAnimationsCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
  import { useDialog } from '../../src/index.js';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import DemoButton from '../shared/DemoButton.svelte';
  import DemoLayout from '../shared/DemoLayout.svelte';
  import DemoOutput from '../shared/DemoOutput.svelte';
  import StoryHeader from '../shared/StoryHeader.svelte';
  import { createDemoResult } from '../shared/demo-result.svelte.js';
  import AnimatedCloseDialog from './AnimatedCloseDialog.svelte';

  const STYLE_ID = 'dialogist-svelte-close-animations-demo-style';

  function ensureDemoStyles(): void {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      dialog.dialogist-animated {
        opacity: 1;
        transform: translateY(0) scale(1);
        transition: opacity 200ms ease, transform 200ms ease;

        @starting-style {
          opacity: 0;
          transform: translateY(16px) scale(0.98);
        }
      }
      dialog.dialogist-animated[data-state="closing"] {
        opacity: 0;
        transform: translateY(16px) scale(0.98);
      }
      dialog.dialogist-animated::backdrop {
        transition: background-color 200ms ease;
        background-color: rgb(0 0 0 / 0.4);
      }
    `;
    document.head.appendChild(style);
  }

  ensureDemoStyles();

  interface Props {
    animationStrategy: 'js-gate' | 'css-native';
  }

  let { animationStrategy }: Props = $props();

  const { open } = useDialog();
  const demo = createDemoResult();

  async function handleClick() {
    const value = await open<
      string,
      { close: (value: string) => void; animationStrategy: 'js-gate' | 'css-native' }
    >((close) => ({ component: AnimatedCloseDialog, props: { close, animationStrategy } }), {
      animationStrategy,
      className: 'dialogist-animated dg-dialog',
    });
    demo.setResult(value);
  }

  const code = $derived(`const { open } = useDialog();

const value = await open(
  (close) => ({ component: AnimatedCloseDialog, props: { close, animationStrategy } }),
  { animationStrategy: '${animationStrategy}', className: 'dialogist-animated dg-dialog' },
);`);
</script>

<DemoLayout>
  <StoryHeader title={closeAnimationsCopy.title} subtitle={closeAnimationsCopy.subtitle} />
  <DemoButton onclick={handleClick}>Open animated dialog</DemoButton>
  <DemoOutput>{demo.result}</DemoOutput>
  <CodeBlock {code} />
</DemoLayout>
