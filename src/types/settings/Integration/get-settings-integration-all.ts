import type { IntegrationDatabase } from './integration-databases';

export type IGetSettingsIntegrationAll = Record<
  IntegrationDatabase,
  { enabled: boolean; active: boolean }
>;
