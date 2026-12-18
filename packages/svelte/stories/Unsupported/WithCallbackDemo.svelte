<script lang="ts">
  import { unsupportedWithCallbackCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
  import { DialogProvider } from '../../src/index.js';
  import OpenButton from './OpenButton.svelte';

  let output = $state(
    'This story simulates a browser without <code>&lt;dialog&gt;.showModal()</code> support to ' +
      'demonstrate the onUnsupported escape hatch — it never opens a real dialog.',
  );

  const code = `<DialogProvider
  onUnsupported={(support) => {
    output = \`onUnsupported called with: \${JSON.stringify(support)}\`;
  }}
>
  <OpenButton ... />
</DialogProvider>`;
</script>

<!-- Nests a second, differently-configured DialogProvider inside the global
     one from preview.ts — only this subtree sees onUnsupported. -->
<DialogProvider
  onUnsupported={(support) => {
    output = `onUnsupported called with: ${JSON.stringify(support)}`;
  }}
>
  <OpenButton
    label="Open dialog (simulated unsupported env)"
    title={unsupportedWithCallbackCopy.title}
    subtitle={unsupportedWithCallbackCopy.subtitle}
    {output}
    {code}
  />
</DialogProvider>
