import type { RecordGqlConnection } from '@/types/graphql/record/RecordGqlConnection';

export type RecordGqlOperationFindManyResult = {
  [objectNamePlural: string]: RecordGqlConnection;
};
