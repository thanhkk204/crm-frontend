import type { RecordGqlConnection } from '@/types/graphql/record/RecordGqlConnection';

export type OnFindManyRecordsCompleted<T> = (
  records: T[],
  options?: {
    pageInfo?: RecordGqlConnection['pageInfo'];
    totalCount?: number;
  },
) => void;
