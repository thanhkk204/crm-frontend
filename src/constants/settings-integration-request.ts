import type { ISettingsIntegration } from '@/types/settings/Integration/settings-integration';
import { imagePath } from '@/configs/image-path';

export const SETTINGS_INTEGRATION_REQUEST_CATEGORY: ISettingsIntegration
  = {
    key: 'request',
    title: 'Request an integration',
    integrations: [
      {
        images: imagePath.github,
        title: 'Request an integration on Github conversations',
        href: 'https://github.com/twentyhq/twenty/discussions/categories/ideas',
        textBtn: 'Go to GitHub',
        key: 'github',
      },
    ],
  };
