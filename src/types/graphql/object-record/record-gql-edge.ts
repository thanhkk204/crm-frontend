import type { RecordGqlNode } from './record-gql-node';

export type RecordGqlEdge = {
  __typename: string;
  node: RecordGqlNode;
  cursor: string;
};
