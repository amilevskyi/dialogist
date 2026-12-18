import { defineConfig } from 'tsup';
import { vueJsxEsbuildPlugin } from './vue-jsx-esbuild-plugin.js';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  esbuildPlugins: [vueJsxEsbuildPlugin()],
});
