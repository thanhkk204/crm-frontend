import type { ISettingsIntegration } from '@/types/settings/Integration/settings-integration';
import { imagePath } from '@/configs/image-path';

export const SETTINGS_INTEGRATION_ZAPIER_CATEGORY: ISettingsIntegration
  = {
    key: 'zapier',
    title: 'With Zapier',
    hyperlinkText: 'See all zaps',
    hyperlink: 'https://zapier.com/apps/twenty/integrations',
    integrations: [
      {
        images: [imagePath.twenty, imagePath.slack],
        type: 'Use',
        title: 'Post to Slack when a company is updated',
        href: 'https://zapier.com/apps/twenty/integrations/slack',
        key: 'twenty-slack',
      },
      {
        images: [imagePath.cal, imagePath.twenty],
        type: 'Use',
        title: 'Create a person when Cal.com event is created',
        href: 'https://zapier.com/apps/twenty/integrations/calcom',
        key: 'cal-twenty',
      },
      {
        images: [imagePath.mailchimp, imagePath.twenty],
        type: 'Use',
        title: 'Create a person when a MailChimp sub is created',
        href: 'https://zapier.com/apps/twenty/integrations/mailchimp',
        key: 'mailchimp-twenty',
      },
      {
        images: [imagePath.tally, imagePath.twenty],
        type: 'Use',
        title: 'Create a company when a Tally form is sent',
        href: 'https://zapier.com/apps/twenty/integrations/tally',
        key: 'tally-twenty',
      },
    ],
  };
