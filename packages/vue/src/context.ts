import type { DialogHost } from '@dialogist/core';
import type { InjectionKey } from 'vue';

export const DIALOG_HOST_KEY: InjectionKey<DialogHost> = Symbol('dialogist:dialog-host');
