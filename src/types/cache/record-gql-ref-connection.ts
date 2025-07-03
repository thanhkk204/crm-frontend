import type { RecordGqlConnection } from '../graphql';
import type { RecordGqlRefEdge } from './record-gql-ref-edge';

export type RecordGqlRefConnection = Omit<RecordGqlConnection, 'edges'> & {
  edges: RecordGqlRefEdge[];
};
