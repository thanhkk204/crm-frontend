import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { RecordGqlConnection } from '@/types/graphql/record/RecordGqlConnection';
import { getRecordFromRecordNode } from '@/utils/getRecordFromRecordNode';

export const getRecordsFromRecordConnection = <T extends ObjectRecord>({
  recordConnection,
}: {
  recordConnection: RecordGqlConnection;
}): T[] => {
  return recordConnection?.edges?.map(edge =>
    getRecordFromRecordNode<T>({ recordNode: edge.node }),
  );
};
