import type { RecordGqlConnection } from './record-gql-connection';

export type RecordGqlOperationFindManyResult = {
  [objectNamePlural: string]: RecordGqlConnection;
};
