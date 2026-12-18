import { describe, expect, it } from 'vitest';
import { withResolvers } from './with-resolvers.js';

describe('withResolvers', () => {
  it('resolves the returned promise when resolve is called', async () => {
    const { promise, resolve } = withResolvers<number>();
    resolve(42);
    await expect(promise).resolves.toBe(42);
  });

  it('rejects the returned promise when reject is called', async () => {
    const { promise, reject } = withResolvers<number>();
    reject(new Error('boom'));
    await expect(promise).rejects.toThrow('boom');
  });

  it('falls back to a manual implementation when Promise.withResolvers is unavailable', async () => {
    const original = Promise.withResolvers;
    // @ts-expect-error simulating an environment without Promise.withResolvers
    Promise.withResolvers = undefined;

    const { promise, resolve } = withResolvers<string>();
    resolve('fallback');
    await expect(promise).resolves.toBe('fallback');

    Promise.withResolvers = original;
  });
});
