import type { ObjectMetadataItem, ObjectMetadataItemIdentifier, ObjectRecord, OnFindManyRecordsCompleted, RecordGqlConnection, RecordGqlEdge, RecordGqlOperationFindManyResult, RecordGqlOperationGqlRecordFields, RecordGqlOperationVariables } from '@/types/graphql';
import type { ApolloError, ApolloQueryResult, FetchMoreQueryOptions, OperationVariables, WatchQueryFetchPolicy } from '@apollo/client';
import { capitalize } from '@/utils/capitalize';
import { filterUniqueRecordEdgesByCursor } from '@/utils/filter/filter-unique-record-edges-by-cursor';
import { isAggregationEnabled } from '@/utils/filter/is-aggregation-enabled';
import { getRecordsFromRecordConnection } from '@/utils/getRecordFromRecordConnection';
import { isDefined } from '@/utils/isDefined';
import { isNonEmptyArray, isNonEmptyString } from '@sniptt/guards';
import { useCallback, useMemo } from 'react';
import { useHandleFindManyRecordsError } from './use-handle-find-many-records-error';

export type UseFindManyRecordsParams<T> = ObjectMetadataItemIdentifier &
  RecordGqlOperationVariables & {
    onCompleted?: OnFindManyRecordsCompleted<T>;
    skip?: boolean;
    recordGqlFields?: RecordGqlOperationGqlRecordFields;
    fetchPolicy?: WatchQueryFetchPolicy;
  };

type UseFindManyRecordsStateParams<
  T,
  TData = RecordGqlOperationFindManyResult,
> = Omit<
  UseFindManyRecordsParams<T>,
  'skip' | 'recordGqlFields' | 'fetchPolicy'
> & {
  data: RecordGqlOperationFindManyResult | undefined;
  error: ApolloError | undefined;
  fetchMore: <
    TFetchData = TData,
    TFetchVars extends OperationVariables = OperationVariables,
  >(
    fetchMoreOptions: FetchMoreQueryOptions<TFetchVars, TFetchData> & {
      updateQuery?: (
        previousQueryResult: TData,
        options: {
          fetchMoreResult: TFetchData;
          variables: TFetchVars;
        },
      ) => TData;
    },
  ) => Promise<ApolloQueryResult<TFetchData>>;
  objectMetadataItem: ObjectMetadataItem;
};

export const useFetchMoreRecordsWithPagination = <
  T extends ObjectRecord = ObjectRecord,
>({
  filter,
  orderBy,
  data,
  error,
  fetchMore,
  objectMetadataItem,
  onCompleted,
}: UseFindManyRecordsStateParams<T>) => {
  const { handleFindManyRecordsError } = useHandleFindManyRecordsError({});

  // TODO: put this into a util inspired from https://github.com/apollographql/apollo-client/blob/master/src/utilities/policies/pagination.ts
  // This function is equivalent to merge function + read function in field policy
  const fetchMoreRecords = useCallback(
    async (): Promise<any> => {
      const hasNextPageLocal = '';
      const lastCursorLocal = '';

      // Remote objects does not support hasNextPage. We cannot rely on it to fetch more records.
      if (
        hasNextPageLocal
        || (!isAggregationEnabled(objectMetadataItem) && !error)
      ) {
        try {
          const { data: fetchMoreDataResult } = await fetchMore({
            variables: {
              filter,
              orderBy,
              lastCursor: isNonEmptyString(lastCursorLocal)
                ? lastCursorLocal
                : undefined,
            },
            updateQuery: (prev, { fetchMoreResult }) => {
              const previousEdges
                  = prev?.[objectMetadataItem.namePlural]?.edges;
              const nextEdges
                  = fetchMoreResult?.[objectMetadataItem.namePlural]?.edges;

              let newEdges: RecordGqlEdge[] = previousEdges ?? [];

              if (isNonEmptyArray(nextEdges)) {
                newEdges = filterUniqueRecordEdgesByCursor([
                  ...newEdges,
                  ...(fetchMoreResult?.[objectMetadataItem.namePlural]
                    ?.edges ?? []),
                ]);
              }

              const pageInfo
                  = fetchMoreResult?.[objectMetadataItem.namePlural]?.pageInfo as RecordGqlConnection['pageInfo'];

              // if (isDefined(pageInfo)) {
              //   set(
              //     cursorFamilyState(queryIdentifier),
              //     pageInfo.endCursor ?? '',
              //   );
              //   set(
              //     hasNextPageFamilyState(queryIdentifier),
              //     pageInfo.hasNextPage ?? false,
              //   );
              // }

              const records = getRecordsFromRecordConnection({
                recordConnection: {
                  edges: newEdges,
                  pageInfo,
                },
              }) as T[];

              onCompleted?.(records, {
                pageInfo,
                totalCount:
                    fetchMoreResult?.[objectMetadataItem.namePlural]
                      ?.totalCount,
              });

              return Object.assign({}, prev, {
                [objectMetadataItem.namePlural]: {
                  __typename: `${capitalize(
                    objectMetadataItem.nameSingular,
                  )}Connection`,
                  edges: newEdges,
                  pageInfo:
                      fetchMoreResult?.[objectMetadataItem?.namePlural]?.pageInfo,
                  totalCount:
                      fetchMoreResult?.[objectMetadataItem?.namePlural]?.totalCount,
                },
              } as RecordGqlOperationFindManyResult);
            },
          });

          return {
            data: fetchMoreDataResult?.[objectMetadataItem.namePlural],
          };
        } catch (error) {
          handleFindManyRecordsError(error as ApolloError);
          return { error: error as ApolloError };
        } finally {
          console.error('finally');
        }
      }
    },
    [
      objectMetadataItem,
      error,
      fetchMore,
      filter,
      orderBy,
      onCompleted,
      handleFindManyRecordsError,
    ],
  );

  const totalCount = data?.[objectMetadataItem.namePlural]?.totalCount;

  const recordConnection = data?.[objectMetadataItem.namePlural];

  const records = useMemo(
    () =>
      isDefined(recordConnection)
        ? getRecordsFromRecordConnection<T>({
            recordConnection,
          })
        : [],
    [recordConnection],
  );

  return {
    fetchMoreRecords,
    totalCount,
    records,
  };
};
