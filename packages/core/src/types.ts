export interface DialogController<T = unknown> {
  readonly id: string;
  readonly element: HTMLDialogElement;
  close(value: T): void;
  dismiss(): void;
}

export type AnimationStrategy = 'js-gate' | 'css-native';

export interface DialogOptions {
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
  onBeforeClose?: () => boolean | Promise<boolean>;
  animationStrategy?: AnimationStrategy;
}

export type DialogRenderer<T> = (controller: DialogController<T>) => void;

export interface SupportCheckResult {
  dialogElement: boolean;
  withResolvers: boolean;
  readonly isFullySupported: boolean;
}

export interface DialogHostOptions {
  onUnsupported?: (support: SupportCheckResult) => void;
}

export interface CloseAnimationOptions {
  closingAttribute?: string;
  fallbackTimeoutMs?: number;
}
