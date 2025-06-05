import type { RecordGqlConnection } from '../object-record';

export type CombinedFindManyRecordsQueryResult = {
  [namePlural: string]: RecordGqlConnection;
};
