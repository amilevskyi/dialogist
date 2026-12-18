/**
 * Ambient module declaration for static image assets under `./assets`,
 * imported as a URL via Vite's built-in asset handling. Referenced via a
 * triple-slash directive from any file (in any package) that imports one of
 * these assets directly, since each package's own tsconfig doesn't include
 * this package's source tree and wouldn't otherwise see this declaration.
 */
declare module '*.png' {
  const src: string;
  export default src;
}
