import type { IGetSettingsIntegrationAll } from '@/types/settings/Integration/get-settings-integration-all';
import type { ISettingsIntegration } from '@/types/settings/Integration/settings-integration';
import { SETTINGS_INTEGRATION_REQUEST_CATEGORY } from '@/constants/settings-integration-request';
import { SETTINGS_INTEGRATION_WINDMILL_CATEGORY } from '@/constants/settings-integration-windmill';
import { SETTINGS_INTEGRATION_ZAPIER_CATEGORY } from '@/constants/settings-integration-zapier';
import { FeatureFlagKey } from '@/generated/graphql';
import { findMockRemoteDatabasesActive } from '@/helpers/find-mock-remote-databases';
import { IntegrationDatabase } from '@/types/settings/Integration/integration-databases';
import { getSettingsIntegrationAll } from '@/utils/integration/get-settings-integration-all';
import { useMemo } from 'react';
import { useIsFeatureEnabled } from '../workspace/use-is-feature-enabled';

export const useSettingsIntegrationCategories
  = (): ISettingsIntegration[] => {
    const isAirtableIntegrationEnabled = useIsFeatureEnabled(
      FeatureFlagKey.IS_AIRTABLE_INTEGRATION_ENABLED,
    );
    const isPostgresqlIntegrationEnabled = useIsFeatureEnabled(
      FeatureFlagKey.IS_POSTGRESQL_INTEGRATION_ENABLED,
    );

    const isStripeIntegrationEnabled = useIsFeatureEnabled(
      FeatureFlagKey.IS_STRIPE_INTEGRATION_ENABLED,
    );
    const payloadSettingAll = useMemo(() => {
      return {
        [IntegrationDatabase.Airtable]: {
          active: findMockRemoteDatabasesActive(IntegrationDatabase.Airtable),
          enabled: isAirtableIntegrationEnabled,
        },
        [IntegrationDatabase.PostgreSQL]: {
          active: findMockRemoteDatabasesActive(IntegrationDatabase.PostgreSQL),
          enabled: isPostgresqlIntegrationEnabled,
        },
        [IntegrationDatabase.Stripe]: {
          active: findMockRemoteDatabasesActive(IntegrationDatabase.Stripe),
          enabled: isStripeIntegrationEnabled,
        },
      } as IGetSettingsIntegrationAll;
    }, [isAirtableIntegrationEnabled, isPostgresqlIntegrationEnabled, isStripeIntegrationEnabled]);

    const allIntegrations = useMemo(() => getSettingsIntegrationAll(payloadSettingAll), [payloadSettingAll]);

    return [
      ...(allIntegrations.integrations.length > 0 ? [allIntegrations] : []),
      SETTINGS_INTEGRATION_ZAPIER_CATEGORY,
      SETTINGS_INTEGRATION_WINDMILL_CATEGORY,
      SETTINGS_INTEGRATION_REQUEST_CATEGORY,
    ];
  };
