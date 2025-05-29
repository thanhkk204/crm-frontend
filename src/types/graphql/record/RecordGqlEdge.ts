import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';

export type RecordGqlEdge = {
  __typename: string;
  node: RecordGqlNode;
  cursor: string;
};
