export interface StoryCopy {
  title: string;
  subtitle: string;
}

export const basicUsageCopy: StoryCopy = {
  title: 'Basic usage',
  subtitle: 'Open a dialog and await its result with a single promise.',
};

export const backdropCopy: StoryCopy = {
  title: 'Backdrop click',
  subtitle: 'Toggle whether clicking outside the dialog dismisses it.',
};

export const closeAnimationsCopy: StoryCopy = {
  title: 'Close animations',
  subtitle: 'Compare the js-gate and css-native close-animation strategies.',
};

export const unsupportedWithCallbackCopy: StoryCopy = {
  title: 'Unsupported: with a callback',
  subtitle: 'An onUnsupported handler runs instead of opening, in place of a thrown error.',
};

export const unsupportedWithoutHandlerCopy: StoryCopy = {
  title: 'Unsupported: without a handler',
  subtitle: 'With no onUnsupported handler, open() throws synchronously instead.',
};
