import type { ApolloCache, StoreObject } from '@apollo/client';
import type { ObjectPermission } from '@/generated/graphql';
import type {
  CachedObjectRecordQueryVariables,
  RecordGqlRefEdge,
} from '@/types/cache';
import type { ObjectMetadataItem, RecordGqlNode } from '@/types/graphql';
import { isNonEmptyString } from '@sniptt/guards';
import { getRecordFromCache } from '../cache/get-record-from-cache';
import { encodeCursor } from '../encode-cursor';
import { getEdgeTypename } from '../get-edge-typename';
import { getRecordNodeFromRecord } from '../getRecordNodeFromRecord';
import { isDefined } from '../isDefined';
import { parseApolloStoreFieldName } from '../parse-apollo-store-field-name';
import { isObjectRecordConnectionWithRefs } from './is-object-record-connection-with-refs';
import { isRecordMatchingFilter } from './is-record-matching-filter';
import { triggerUpdateRelationsOptimisticEffect } from './trigger-update-relations-optimistic-effect';

/*
  TODO: for now new records are added to all cached record lists, no matter what the variables (filters, orderBy, etc.) are.
  We need to refactor how the record creation works in the RecordTable so the created record row is temporarily displayed with a local state,
  then we'll be able to uncomment the code below so the cached lists are updated coherently with the variables.
*/
type TriggerCreateRecordsOptimisticEffectArgs = {
  cache: ApolloCache<object>;
  objectMetadataItem: ObjectMetadataItem;
  recordsToCreate: RecordGqlNode[];
  objectMetadataItems: ObjectMetadataItem[];
  shouldMatchRootQueryFilter?: boolean;
  checkForRecordInCache?: boolean;
  objectPermissionsByObjectMetadataId: Record<string, ObjectPermission>;
};
export const triggerCreateRecordsOptimisticEffect = ({
  cache,
  objectMetadataItem,
  recordsToCreate,
  objectMetadataItems,
  shouldMatchRootQueryFilter,
  checkForRecordInCache = false,
  objectPermissionsByObjectMetadataId,
}: TriggerCreateRecordsOptimisticEffectArgs) => {
  const getRecordNodeFromCache = (recordId: string): RecordGqlNode | null => {
    const cachedRecord = getRecordFromCache({
      cache,
      objectMetadataItem,
      objectMetadataItems,
      recordId,
      objectPermissionsByObjectMetadataId,
    });
    return getRecordNodeFromRecord({
      objectMetadataItem,
      objectMetadataItems,
      record: cachedRecord,
      computeReferences: false,
    });
  };

  recordsToCreate.forEach((record) => {
    const currentSourceRecord = checkForRecordInCache
      ? getRecordNodeFromCache(record.id)
      : null;
    triggerUpdateRelationsOptimisticEffect({
      cache,
      sourceObjectMetadataItem: objectMetadataItem,
      currentSourceRecord,
      updatedSourceRecord: record,
      objectMetadataItems,
    });
  });

  cache.modify<StoreObject>({
    broadcast: false,
    fields: {
      [objectMetadataItem.namePlural]: (
        rootQueryCachedResponse,
        { DELETE: _DELETE, readField, storeFieldName, toReference },
      ) => {
        const shouldSkip = !isObjectRecordConnectionWithRefs(
          objectMetadataItem.nameSingular,
          rootQueryCachedResponse,
        );

        if (shouldSkip) {
          return rootQueryCachedResponse;
        }

        const { fieldVariables: rootQueryVariables }
          = parseApolloStoreFieldName<CachedObjectRecordQueryVariables>(
            storeFieldName,
          );

        const rootQueryFilter = rootQueryVariables?.filter;

        const rootQueryCachedObjectRecordConnection = rootQueryCachedResponse;

        const rootQueryCachedRecordEdges = readField<RecordGqlRefEdge[]>(
          'edges',
          rootQueryCachedObjectRecordConnection,
        );

        const rootQueryCachedRecordTotalCount = readField<number | undefined>(
          'totalCount',
          rootQueryCachedObjectRecordConnection,
        );

        const rootQueryCachedPageInfo = readField<{
          startCursor?: string;
          endCursor?: string;
          hasNextPage?: boolean;
          hasPreviousPage?: boolean;
        }>('pageInfo', rootQueryCachedObjectRecordConnection);

        const nextRootQueryCachedRecordEdges = rootQueryCachedRecordEdges
          ? [...rootQueryCachedRecordEdges]
          : [];

        const nextQueryCachedPageInfo = isDefined(rootQueryCachedPageInfo)
          ? { ...rootQueryCachedPageInfo }
          : {};

        const hasAddedRecords = recordsToCreate
          .map((recordToCreate) => {
            if (isNonEmptyString(recordToCreate.id)) {
              if (
                isDefined(rootQueryFilter)
                && shouldMatchRootQueryFilter === true
              ) {
                const recordToCreateMatchesThisRootQueryFilter
                  = isRecordMatchingFilter({
                    record: recordToCreate,
                    filter: rootQueryFilter,
                    objectMetadataItem,
                  });

                if (!recordToCreateMatchesThisRootQueryFilter) {
                  return false;
                }
              }

              const recordToCreateReference = toReference(recordToCreate);

              if (!recordToCreateReference) {
                throw new Error(
                  `Failed to create reference for record with id: ${recordToCreate.id}`,
                );
              }

              const recordAlreadyInCache = rootQueryCachedRecordEdges?.some(
                (cachedEdge) => {
                  return (
                    cache.identify(recordToCreateReference)
                    === cache.identify(cachedEdge.node)
                  );
                },
              );

              if (recordToCreateReference && !recordAlreadyInCache) {
                const cursor = encodeCursor(recordToCreate);

                const edge = {
                  __typename: getEdgeTypename(objectMetadataItem.nameSingular),
                  node: recordToCreateReference,
                  cursor,
                };

                if (
                  !isDefined(recordToCreate.position)
                  || recordToCreate.position === 'first'
                ) {
                  nextRootQueryCachedRecordEdges.unshift(edge);
                  nextQueryCachedPageInfo.startCursor = cursor;
                } else if (recordToCreate.position === 'last') {
                  nextRootQueryCachedRecordEdges.push(edge);
                  nextQueryCachedPageInfo.endCursor = cursor;
                } else if (typeof recordToCreate.position === 'number') {
                  let index = Math.round(
                    nextRootQueryCachedRecordEdges.length
                    * recordToCreate.position,
                  );

                  if (recordToCreate.position < 0) {
                    index = Math.max(
                      0,
                      nextRootQueryCachedRecordEdges.length
                      + Math.round(recordToCreate.position),
                    );
                  } else if (recordToCreate.position > 1) {
                    index = nextRootQueryCachedRecordEdges.length;
                  }

                  index = Math.max(
                    0,
                    Math.min(index, nextRootQueryCachedRecordEdges.length),
                  );

                  nextRootQueryCachedRecordEdges.splice(index, 0, edge);

                  if (index === 0) {
                    nextQueryCachedPageInfo.startCursor = cursor;
                  } else if (
                    index
                    === nextRootQueryCachedRecordEdges.length - 1
                  ) {
                    nextQueryCachedPageInfo.endCursor = cursor;
                  }
                }

                return true;
              }
            }

            return false;
          })
          .some(hasAddedRecord => hasAddedRecord);

        if (!hasAddedRecords) {
          return rootQueryCachedObjectRecordConnection;
        }

        return {
          ...rootQueryCachedObjectRecordConnection,
          edges: nextRootQueryCachedRecordEdges,
          totalCount: isDefined(rootQueryCachedRecordTotalCount)
            ? rootQueryCachedRecordTotalCount + 1
            : undefined,
          pageInfo: nextQueryCachedPageInfo,
        };
      },
    },
  });
};
