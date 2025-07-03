import { MOCK_REMOTE_DATABASES } from '@/constants/mock-remote-databases';

export const findMockRemoteDatabases = (database: string) => {
  return MOCK_REMOTE_DATABASES.find(({ name }) => name === database);
};

export const findMockRemoteDatabasesActive = (database: string) => {
  return findMockRemoteDatabases(database)?.isActive || false;
};
