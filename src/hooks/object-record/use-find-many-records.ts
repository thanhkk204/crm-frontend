import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectMetadataItemIdentifier } from '@/types/graphql/object-metadata/object-metadata-item-identifier';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { OnFindManyRecordsCompleted } from '@/types/graphql/record/OnFindManyRecordsCompleted';
import type { RecordGqlOperationFindManyResult } from '@/types/graphql/record/RecordGqlOperationFindManyResult';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import type { RecordGqlOperationVariables } from '@/types/graphql/record/RecordGqlOperationVariables';
import type { WatchQueryFetchPolicy } from '@apollo/client';
import { useObjectMetadataItems } from '@/hooks/object-metadata/use-object-metadata-Items';
import { useFindManyRecordsQuery } from '@/hooks/object-record/use-find-many-records-query';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { useQuery } from '@apollo/client';

export type UseFindManyRecordsParams<T> = ObjectMetadataItemIdentifier &
  RecordGqlOperationVariables & {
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
  // onError,
  // onCompleted,
  cursorFilter,
  withSoftDeleted = false,
}: UseFindManyRecordsParams<T>) => {
  const { objectMetadataItems } = useObjectMetadataItems();
  const objectMetadataItem = objectMetadataItems?.find(
    (item) => {
      return item.namePlural === objectNameSingular || item.nameSingular === objectNameSingular;
    },
  ) as ObjectMetadataItem;
  const { findManyRecordsQuery } = useFindManyRecordsQuery({
    objectNameSingular,
    recordGqlFields,
    cursorDirection: cursorFilter?.cursorDirection,
  });

  // const { handleFindManyRecordsError } = useHandleFindManyRecordsError({
  //   objectMetadataItem,
  //   handleError: onError,
  // });

  // const queryIdentifier = getQueryIdentifier({
  //   objectNameSingular,
  //   filter,
  //   orderBy,
  //   limit,
  // });

  // const { handleFindManyRecordsCompleted } = useHandleFindManyRecordsCompleted({
  //   objectMetadataItem,
  //   queryIdentifier,
  //   onCompleted,
  // });

  const withSoftDeleterFilter = {
    or: [{ deletedAt: { is: 'NULL' } }, { deletedAt: { is: 'NOT_NULL' } }],
  };

  const { data, loading, error } = useQuery<RecordGqlOperationFindManyResult>(findManyRecordsQuery, {
    skip: skip || (!objectMetadataItem && objectNameSingular !== CoreObjectNameSingular.View),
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

  const pageInfo = data?.[objectMetadataItem?.namePlural || CoreObjectNameSingular.View]?.pageInfo;
  const totalCount = data?.[objectMetadataItem?.namePlural || CoreObjectNameSingular.View]?.totalCount;

  return {
    objectMetadataItem,
    // records,
    totalCount,
    loading,
    error,
    data,
    // fetchMoreRecords,
    // queryStateIdentifier: queryIdentifier,
    // hasNextPage,
    pageInfo,
  };
};
