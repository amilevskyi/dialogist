import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    alias: {
      // Resolve straight to core's source instead of its built dist/, so
      // tests don't depend on having run `pnpm --filter @dialogist/core run
      // build` first. Vite falls back from a .js import to the sibling .ts
      // file, so core's internal `./foo.js`-style imports still resolve.
      '@dialogist/core': fileURLToPath(new URL('../core/src/index.ts', import.meta.url)),
    },
    conditions: ['browser'],
  },
  test: {
    environment: 'happy-dom',
    setupFiles: ['./test/test-setup.ts'],
    include: ['test/**/*.test.ts'],
  },
});
