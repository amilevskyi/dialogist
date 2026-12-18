import { readFile } from 'node:fs/promises';
import babel from '@babel/core';
import type { Plugin } from 'esbuild';

/**
 * esbuild has no native understanding of Vue's JSX dialect (it only knows
 * the React/Preact-style automatic/classic runtimes), and the community
 * esbuild adapter for it (`esbuild-plugin-vue-jsx`) has been unmaintained
 * since 2022 and pins a pre-3.5 `@vue/babel-plugin-jsx`. This plugin runs
 * the same `@babel/preset-typescript` + `@vue/babel-plugin-jsx` pipeline
 * `@vitejs/plugin-vue-jsx` itself uses under the hood, wired into esbuild's
 * `onLoad` hook instead of Vite's transform hook, so tsup's production
 * build can compile the same `.tsx` sources Storybook/vitest do.
 */
export function vueJsxEsbuildPlugin(): Plugin {
  return {
    name: 'vue-jsx',
    setup(build) {
      build.onLoad({ filter: /\.tsx$/ }, async (args) => {
        const source = await readFile(args.path, 'utf8');
        const result = await babel.transformAsync(source, {
          filename: args.path,
          presets: [['@babel/preset-typescript', { isTSX: true, allExtensions: true }]],
          plugins: ['@vue/babel-plugin-jsx'],
          babelrc: false,
          configFile: false,
          sourceMaps: false,
        });
        return { contents: result?.code ?? '', loader: 'js' };
      });
    },
  };
}
