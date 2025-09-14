import type { ApolloCache, StoreObject } from '@apollo/client';
import type { RecordGqlRefEdge } from '@/types/cache';
import type { ObjectMetadataItem, RecordGqlNode } from '@/types/graphql';
import { isDefined } from '../isDefined';
import { isObjectRecordConnectionWithRefs } from './is-object-record-connection-with-refs';
import { triggerUpdateRelationsOptimisticEffect } from './trigger-update-relations-optimistic-effect';

export const triggerDestroyRecordsOptimisticEffect = ({
  cache,
  objectMetadataItem,
  recordsToDestroy,
  objectMetadataItems,
}: {
  cache: ApolloCache<unknown>;
  objectMetadataItem: ObjectMetadataItem;
  recordsToDestroy: RecordGqlNode[];
  objectMetadataItems: ObjectMetadataItem[];
}) => {
  cache.modify<StoreObject>({
    fields: {
      [objectMetadataItem.namePlural]: (
        rootQueryCachedResponse,
        { readField },
      ) => {
        const rootQueryCachedResponseIsNotACachedObjectRecordConnection
          = !isObjectRecordConnectionWithRefs(
            objectMetadataItem.nameSingular,
            rootQueryCachedResponse,
          );

        if (rootQueryCachedResponseIsNotACachedObjectRecordConnection) {
          return rootQueryCachedResponse;
        }

        const rootQueryCachedObjectRecordConnection = rootQueryCachedResponse;

        const recordIdsToDestroy = recordsToDestroy.map(({ id }) => id);
        const cachedEdges = readField<RecordGqlRefEdge[]>(
          'edges',
          rootQueryCachedObjectRecordConnection,
        );

        const totalCount = readField<number | undefined>(
          'totalCount',
          rootQueryCachedObjectRecordConnection,
        );

        const nextCachedEdges
          = cachedEdges?.filter((cachedEdge) => {
            const nodeId = readField<string>('id', cachedEdge.node);

            return nodeId && !recordIdsToDestroy.includes(nodeId);
          }) || [];

        if (nextCachedEdges.length === cachedEdges?.length) {
          return rootQueryCachedObjectRecordConnection;
        }

        return {
          ...rootQueryCachedObjectRecordConnection,
          edges: nextCachedEdges,
          totalCount: isDefined(totalCount)
            ? totalCount - recordIdsToDestroy.length
            : undefined,
        };
      },
    },
  });

  recordsToDestroy.forEach((recordToDestroy) => {
    triggerUpdateRelationsOptimisticEffect({
      cache,
      sourceObjectMetadataItem: objectMetadataItem,
      currentSourceRecord: recordToDestroy,
      updatedSourceRecord: null,
      objectMetadataItems,
    });

    cache.evict({ id: cache.identify(recordToDestroy) });
  });
};
