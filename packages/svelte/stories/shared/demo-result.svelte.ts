export function createDemoResult() {
  let result = $state('(none yet)');

  return {
    get result() {
      return result;
    },
    setResult(value: unknown) {
      result = JSON.stringify(value) ?? 'undefined';
    },
  };
}
