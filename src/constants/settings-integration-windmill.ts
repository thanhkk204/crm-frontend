import type { ISettingsIntegration } from '@/types/settings/Integration/settings-integration';
import { imagePath } from '@/configs/image-path';

export const SETTINGS_INTEGRATION_WINDMILL_CATEGORY: ISettingsIntegration
  = {
    key: 'windmill',
    title: 'With Windmill',
    integrations: [
      {
        images: imagePath.windmill,
        title: 'Create a workflow with Windmill',
        href: 'https://www.windmill.dev',
        textBtn: 'Go to Windmill',
        key: 'windmill',
      },
    ],
  };
