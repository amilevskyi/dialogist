import { create } from 'storybook/theming/create';

// A neutral "zinc" palette (shadcn/ui's default), matching the story-content
// tokens in docs-theme.css, so the Storybook chrome and the demos it frames
// read as one consistent, monochrome design rather than two clashing ones.
export const theme = create({
  base: 'light',
  brandTitle: 'dialogist',
  brandUrl: 'https://github.com/amilevskyi/dialogist',
  brandTarget: '_self',
  colorPrimary: '#18181b',
  colorSecondary: '#18181b',
  fontBase: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
  fontCode: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace',
});
