export interface Resolvers<T> {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
}

/**
 * Internal equivalent of `Promise.withResolvers()`: uses the native method
 * when available, otherwise builds the same shape manually. Never installed
 * as a global polyfill.
 */
export function withResolvers<T>(): Resolvers<T> {
  if (typeof Promise.withResolvers === 'function') {
    return Promise.withResolvers<T>();
  }

  let resolve!: Resolvers<T>['resolve'];
  let reject!: Resolvers<T>['reject'];
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return { promise, resolve, reject };
}
