import type {
  ObjectMetadataItem,
  RecordGqlOperationFindManyResult,
} from '@/types/graphql';
import type { ObjectMetadataItemIdentifier } from '@/types/graphql/object-metadata/object-metadata-item-identifier';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { OnFindManyRecordsCompleted } from '@/types/graphql/record/OnFindManyRecordsCompleted';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import type { RecordGqlOperationVariables } from '@/types/graphql/record/RecordGqlOperationVariables';
import type { WatchQueryFetchPolicy } from '@apollo/client';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecordsQuery } from '@/hooks/object-record/use-find-many-records-query';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { useQuery } from '@apollo/client';
import { useHandleFindManyRecordsCompleted } from './use-handle-find-many-records-completed';
import { useHandleFindManyRecordsError } from './use-handle-find-many-records-error';

export type UseFindManyRecordsParams<T> = ObjectMetadataItemIdentifier
  & RecordGqlOperationVariables & {
    onError?: (error?: Error) => void;
    onCompleted?: OnFindManyRecordsCompleted<T>;
    skip?: boolean;
    recordGqlFields?: RecordGqlOperationGqlRecordFields;
    fetchPolicy?: WatchQueryFetchPolicy;
    withSoftDeleted?: boolean;
  };

export const useFindManyRecords = <T extends ObjectRecord = ObjectRecord>({
  objectNameSingular,
  filter,
  orderBy,
  limit,
  skip,
  recordGqlFields,
  fetchPolicy,
  onError,
  onCompleted,
  cursorFilter,
  withSoftDeleted = false,
}: UseFindManyRecordsParams<T>) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;
  const { findManyRecordsQuery } = useFindManyRecordsQuery({
    objectNameSingular,
    recordGqlFields,
    cursorDirection: cursorFilter?.cursorDirection,
  });

  const { handleFindManyRecordsError } = useHandleFindManyRecordsError({
    handleError: onError,
  });

  const { handleFindManyRecordsCompleted } = useHandleFindManyRecordsCompleted({
    objectMetadataItem,
    onCompleted: onCompleted as any,
  });

  const withSoftDeleterFilter = {
    or: [{ deletedAt: { is: 'NULL' } }, { deletedAt: { is: 'NOT_NULL' } }],
  };

  const { data, loading, error, refetch, fetchMore }
    = useQuery<RecordGqlOperationFindManyResult>(findManyRecordsQuery, {
      skip:
        skip
        || (!objectMetadataItem
          && objectNameSingular !== CoreObjectNameSingular.View),
      variables: {
        filter: withSoftDeleted
          ? {
              and: [
                ...(filter ? [filter] : []),
                ...(withSoftDeleted ? [withSoftDeleterFilter] : []),
              ],
            }
          : filter,
        orderBy,
        lastCursor: cursorFilter?.cursor ?? undefined,
        limit,
      },
      fetchPolicy,
      onCompleted: handleFindManyRecordsCompleted,
      onError: handleFindManyRecordsError,
    });

  // const { fetchMoreRecords, records, hasNextPage }
  //   = useFetchMoreRecordsWithPagination<T>({
  //     objectNameSingular,
  //     filter,
  //     orderBy,
  //     limit,
  //     fetchMore,
  //     data,
  //     error,
  //     objectMetadataItem,
  //   });

  const currentData
    = data?.[objectMetadataItem?.namePlural || CoreObjectNameSingular.View];
  const pageInfo = currentData?.pageInfo;
  const totalCount = currentData?.totalCount;
  const hasNextPage = currentData?.pageInfo?.hasNextPage;

  return {
    objectMetadataItem,
    // records,
    totalCount,
    loading,
    error,
    data,
    refetch,
    fetchMore,
    // fetchMoreRecords,
    // queryStateIdentifier: queryIdentifier,
    hasNextPage,
    pageInfo,
  };
};
