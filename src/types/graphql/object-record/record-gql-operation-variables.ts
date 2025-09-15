import type { RecordGqlOperationFilter } from './record-gql-operation-filter';
import type { RecordGqlOperationOrderBy } from './record-gql-operation-order-by';
import type { QueryCursorDirection } from '@/utils/generateFindManyRecordsQuery';

export type RecordGqlOperationVariables = {
  filter?: RecordGqlOperationFilter;
  orderBy?: RecordGqlOperationOrderBy;
  limit?: number;
  cursorFilter?: {
    cursor: string;
    cursorDirection: QueryCursorDirection;
  };
};
