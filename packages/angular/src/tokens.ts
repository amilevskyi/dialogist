import { InjectionToken } from '@angular/core';
import type { DialogHost } from '@dialogist/core';

export const DIALOG_HOST = new InjectionToken<DialogHost>('dialogist.DIALOG_HOST');

export const DIALOG_CLOSE = new InjectionToken<(value: unknown) => void>('dialogist.DIALOG_CLOSE');
