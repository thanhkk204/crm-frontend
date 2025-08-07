import type { RecordGqlOperationFilter } from '@/types/graphql/record/RecordGqlOperationFilter';
import type { RecordGqlOperationOrderBy } from '@/types/graphql/record/RecordGqlOperationOrderBy';
import type { QueryCursorDirection } from '@/utils/generateFindManyRecordsQuery';

export type RecordGqlOperationVariables = {
  filter?: RecordGqlOperationFilter;
  orderBy?: RecordGqlOperationOrderBy;
  limit?: number;
  cursorFilter?: {
    cursor?: string;
    cursorDirection?: QueryCursorDirection;
  };
};
