import type { IntegrationBoxProps } from '@/components/settings/integrations/integration-box';

export type IIntegrationItem = Pick<
  IntegrationBoxProps,
  'href' | 'images' | 'type' | 'title' | 'textBtn'
> & {
  key: string;
};

export type ISettingsIntegration = {
  key: string;
  title: string;
  hyperlinkText?: string;
  hyperlink?: string;
  integrations: IIntegrationItem[];
};
