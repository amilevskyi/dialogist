import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  // esbuild only keeps a directive prologue from the entry module when
  // bundling, so 'use client' on the individual source files wouldn't
  // survive into dist/index.js — add it here instead.
  banner: {
    js: "'use client';",
  },
});
