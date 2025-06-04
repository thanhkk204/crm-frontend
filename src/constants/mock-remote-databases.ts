import type { MockRemoteDatabase } from '@/types/settings/Integration/integration-databases';
import { IntegrationDatabase } from '@/types/settings/Integration/integration-databases';

export const MOCK_REMOTE_DATABASES: MockRemoteDatabase[] = [
  {
    name: IntegrationDatabase.Airtable,
    isActive: false,
  },
  {
    name: IntegrationDatabase.PostgreSQL,
    isActive: true,
  },
  {
    name: IntegrationDatabase.Stripe,
    isActive: true,
  },
];
