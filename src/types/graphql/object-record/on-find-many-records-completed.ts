import type { RecordGqlConnection } from './record-gql-connection';

export type OnFindManyRecordsCompleted<T> = (
  records: T[],
  options?: {
    pageInfo?: RecordGqlConnection['pageInfo'];
    totalCount?: number;
  },
) => void;
