import {
  applySiteIdentity,
  layoutCustomisations,
} from '@dialogist/shared-storybook-config/manager-config';
import { theme } from '@dialogist/shared-storybook-config/theme';
import { addons } from 'storybook/manager-api';

addons.setConfig({ theme, layoutCustomisations });
applySiteIdentity();
