import type { IGetSettingsIntegrationAll } from '@/types/settings/Integration/get-settings-integration-all';
import type {
  IIntegrationItem,
  ISettingsIntegration,
} from '@/types/settings/Integration/settings-integration';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { imagePath } from '@/configs/image-path';
import { IntegrationDatabase } from '@/types/settings/Integration/integration-databases';
import { formatReplaceKey } from '../join-url';

export const getSettingsIntegrationAll = ({
  airtable,
  postgresql,
  stripe,
}: IGetSettingsIntegrationAll): ISettingsIntegration => ({
  key: 'all',
  title: 'All',
  integrations: [
    airtable?.enabled
    && ({
      title: 'Airtable',
      images: imagePath.airtable,
      type: airtable.active ? 'Active' : 'Add',
      href: formatReplaceKey(
        dynamicPaths.settingsIntegrations,
        IntegrationDatabase.Airtable,
      ),
      key: IntegrationDatabase.Airtable,
    } as IIntegrationItem),

    postgresql?.enabled
    && ({
      title: 'PostgreSQL',
      images: imagePath.postgresql,
      type: postgresql.active ? 'Active' : 'Add',
      href: formatReplaceKey(
        dynamicPaths.settingsIntegrations,
        IntegrationDatabase.PostgreSQL,
      ),
      key: IntegrationDatabase.PostgreSQL,
    } as IIntegrationItem),

    stripe?.enabled
    && ({
      title: 'Stripe',
      images: imagePath.stripe,
      type: stripe.active ? 'Active' : 'Add',
      href: formatReplaceKey(
        dynamicPaths.settingsIntegrations,
        IntegrationDatabase.Stripe,
      ),
      key: IntegrationDatabase.Stripe,
    } as IIntegrationItem),
  ].filter(Boolean) as IIntegrationItem[],
});
