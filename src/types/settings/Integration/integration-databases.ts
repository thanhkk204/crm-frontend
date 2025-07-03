export enum IntegrationDatabase {
  Airtable = 'airtable',
  PostgreSQL = 'postgresql',
  Stripe = 'stripe',
}

export type MockRemoteDatabase = {
  name: IntegrationDatabase;
  isActive: boolean;
};
