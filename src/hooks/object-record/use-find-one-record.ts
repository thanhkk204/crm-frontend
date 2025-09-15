import type {
  ObjectMetadataItem,
  ObjectMetadataItemIdentifier,
  RecordGqlNode,
  RecordGqlOperationGqlRecordFields,
} from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindOneRecordQuery } from '@/hooks/object-record/use-find-one-record-query';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { getRecordFromRecordNode } from '@/utils/getRecordFromRecordNode';
import { isDefined } from '@/utils/isDefined';
import { useQuery } from '@apollo/client';
import { useMemo } from 'react';

export const useFindOneRecord = <T extends ObjectRecord = ObjectRecord>({
  objectNameSingular,
  objectRecordId = '',
  recordGqlFields,
  onCompleted,
  skip,
  withSoftDeleted = false,
}: ObjectMetadataItemIdentifier & {
  objectRecordId: string | undefined;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  onCompleted?: (data: T) => void;
  skip?: boolean;
  withSoftDeleted?: boolean;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;
  const computedRecordGqlFields
    = recordGqlFields ?? generateDepthOneRecordGqlFields({ objectMetadataItem });

  const { findOneRecordQuery } = useFindOneRecordQuery({
    objectNameSingular,
    recordGqlFields: computedRecordGqlFields,
    withSoftDeleted,
  });

  const { data, loading, error } = useQuery<{
    [nameSingular: string]: RecordGqlNode;
  }>(findOneRecordQuery, {
    skip: !objectMetadataItem || !objectRecordId || skip,
    variables: { objectRecordId },
    onCompleted: (data) => {
      if (data[objectNameSingular]) {
        const recordWithoutConnection = getRecordFromRecordNode<T>({
          recordNode: data[objectNameSingular],
        });

        if (isDefined(recordWithoutConnection)) {
          onCompleted?.(recordWithoutConnection);
        }
      }
    },
  });

  // TODO: Remove connection from record
  const recordWithoutConnection = useMemo(
    () =>
      data?.[objectNameSingular]
        ? getRecordFromRecordNode<T>({
            recordNode: data?.[objectNameSingular],
          })
        : undefined,
    [data, objectNameSingular],
  );

  return {
    record: recordWithoutConnection,
    loading,
    error,
  };
};
