import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { RecordGqlConnection } from '@/types/graphql/record/RecordGqlConnection';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { getConnectionTypename } from '@/utils/get-connection-typename';
import { getEmptyPageInfo } from '@/utils/get-empty-page-info';
import { getRecordEdgeFromRecord } from '@/utils/get-record-edge-from-record';

export const getRecordConnectionFromRecords = <T extends ObjectRecord>({
  objectMetadataItems,
  objectMetadataItem,
  records,
  recordGqlFields,
  withPageInfo = true,
  computeReferences = false,
  isRootLevel = true,
}: {
  objectMetadataItems: ObjectMetadataItem[];
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    'fields' | 'namePlural' | 'nameSingular'
  >;
  records: T[];
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  withPageInfo?: boolean;
  isRootLevel?: boolean;
  computeReferences?: boolean;
}) => {
  return {
    __typename: getConnectionTypename(objectMetadataItem.nameSingular),
    edges: records.map((record) => {
      return getRecordEdgeFromRecord({
        objectMetadataItems,
        objectMetadataItem,
        recordGqlFields,
        record,
        isRootLevel,
        computeReferences,
      });
    }),
    ...(withPageInfo && { pageInfo: getEmptyPageInfo() }),
    ...(withPageInfo && { totalCount: records.length }),
  } as RecordGqlConnection;
};
