import type {
  ObjectMetadataItem,
  OnFindManyRecordsCompleted,
  RecordGqlOperationFindManyResult,
} from '@/types/graphql';
import { getRecordsFromRecordConnection } from '@/utils/getRecordFromRecordConnection';
import { isDefined } from '@/utils/isDefined';
import { useCallback } from 'react';

export const useHandleFindManyRecordsCompleted = <T>({
  onCompleted,
  objectMetadataItem,
}: {
  objectMetadataItem: ObjectMetadataItem;
  onCompleted?: OnFindManyRecordsCompleted<T>;
}) => {
  const handleFindManyRecordsCompleted = useCallback(
    (data: RecordGqlOperationFindManyResult) => {
      if (!isDefined(data)) {
        onCompleted?.([]);
      }

      const pageInfo = data?.[objectMetadataItem.namePlural]?.pageInfo;

      const records = getRecordsFromRecordConnection({
        recordConnection: data?.[objectMetadataItem.namePlural] ?? {
          edges: [],
          pageInfo: {},
        },
      }) as T[];

      onCompleted?.(records, {
        pageInfo,
        totalCount: data?.[objectMetadataItem.namePlural]?.totalCount,
      });

      // if (isDefined(data?.[objectMetadataItem.namePlural])) {
      //   setLastCursor(pageInfo.endCursor ?? '');
      //   setHasNextPage(pageInfo.hasNextPage ?? false);
      // }
    },
    [onCompleted, objectMetadataItem.namePlural],
  );

  return {
    handleFindManyRecordsCompleted,
  };
};
