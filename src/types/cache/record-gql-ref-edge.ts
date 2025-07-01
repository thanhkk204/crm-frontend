import type { RecordGqlEdge } from '../graphql';
import type { RecordGqlRefNode } from './record-gql-ref-node';

export type RecordGqlRefEdge = Omit<RecordGqlEdge, 'node'> & {
  node: RecordGqlRefNode;
};
