import { fileURLToPath } from 'node:url';
import solid from 'vite-plugin-solid';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [solid()],
  resolve: {
    alias: {
      // Resolve straight to core's source instead of its built dist/, so
      // tests don't depend on having run `pnpm --filter @dialogist/core run
      // build` first. Vite falls back from a .js import to the sibling .ts
      // file, so core's internal `./foo.js`-style imports still resolve.
      '@dialogist/core': fileURLToPath(new URL('../core/src/index.ts', import.meta.url)),
    },
    // Solid's package exports a dev build (extra warnings) under the
    // `development` condition and a browser-specific build under `browser` —
    // both need to be selected explicitly for `solid-testing`/vitest, or
    // Solid resolves its Node/SSR build instead and components never mount.
    conditions: ['development', 'browser'],
  },
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
