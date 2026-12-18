import { fileURLToPath } from 'node:url';
import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [angular({ tsconfig: fileURLToPath(new URL('./tsconfig.spec.json', import.meta.url)) })],
  resolve: {
    alias: {
      // Resolve straight to core's source instead of its built dist/, so
      // tests don't depend on having run `pnpm --filter @dialogist/core run
      // build` first. Vite falls back from a .js import to the sibling .ts
      // file, so core's internal `./foo.js`-style imports still resolve.
      '@dialogist/core': fileURLToPath(new URL('../core/src/index.ts', import.meta.url)),
    },
  },
  test: {
    // Unlike every other adapter, this package uses jsdom instead of
    // happy-dom: `@testing-library/angular`'s `render()` internally polls
    // DOM stability via `MutationObserver`, and happy-dom's implementation
    // of it isn't complete enough for that to work (`observer.observe is
    // not a function`) — jsdom's is.
    environment: 'jsdom',
    // @analogjs/vitest-angular's setup-zone wraps describe/it/beforeEach/
    // afterEach to run inside a zone.js test zone — it patches those as
    // globals, so they must actually be registered as globals here.
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
});
