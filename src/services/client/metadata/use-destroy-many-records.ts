import type { ObjectMetadataItem, ObjectRecord } from '@/types/graphql';
import { DEFAULT_MUTATION_BATCH_SIZE } from '@/constants/default-mutation-batch-size';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useGetRecordFromCache } from '@/hooks/cache/use-get-record-from-cache';
import { useObjectPermissions } from '@/hooks/object-record/use-object-permissions';
import { useRefetchAggregateQueries } from '@/hooks/object-record/use-refetch-aggregate-queries';
import { capitalize } from '@/utils/capitalize';
import { getDestroyManyRecordsMutationResponseField } from '@/utils/fields/get-destroy-many-records-mutation-response-field';
import { isDefined } from '@/utils/isDefined';
import { triggerCreateRecordsOptimisticEffect } from '@/utils/record/trigger-create-records-optimistic-effect';
import { triggerDestroyRecordsOptimisticEffect } from '@/utils/record/trigger-destroy-records-optimistic-effect';
import { sleep } from '@/utils/sleep';
import { useApolloClient } from '@apollo/client';
import { useDestroyManyRecordsMutation } from './use-destroy-many-records-mutation';

type useDestroyManyRecordProps = {
  objectNameSingular: string;
  refetchFindManyQuery?: boolean;
};

export type DestroyManyRecordsProps = {
  recordIdsToDestroy: string[];
  skipOptimisticEffect?: boolean;
  delayInMsBetweenRequests?: number;
};

export const useDestroyManyRecords = ({
  objectNameSingular,
}: useDestroyManyRecordProps) => {
  const mutationPageSize = DEFAULT_MUTATION_BATCH_SIZE;

  const apolloClient = useApolloClient();

  const { objectItems, handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;
  const namePlural = objectMetadataItem?.namePlural ?? '';
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();

  const getRecordFromCache = useGetRecordFromCache({ objectNameSingular });

  const { destroyManyRecordsMutation } = useDestroyManyRecordsMutation({
    objectNameSingular,
  });

  const { refetchAggregateQueries } = useRefetchAggregateQueries({
    objectMetadataNamePlural: namePlural,
  });

  const mutationResponseField
    = getDestroyManyRecordsMutationResponseField(namePlural);

  const destroyManyRecords = async ({
    recordIdsToDestroy,
    delayInMsBetweenRequests,
    skipOptimisticEffect = false,
  }: DestroyManyRecordsProps) => {
    const numberOfBatches = Math.ceil(
      recordIdsToDestroy.length / mutationPageSize,
    );

    const destroyedRecords = [];

    for (let batchIndex = 0; batchIndex < numberOfBatches; batchIndex++) {
      const batchedIdToDestroy = recordIdsToDestroy.slice(
        batchIndex * mutationPageSize,
        (batchIndex + 1) * mutationPageSize,
      );

      const cachedRecords = batchedIdToDestroy
        .map(recordId => getRecordFromCache(recordId, apolloClient.cache))
        .filter(isDefined);

      const destroyedRecordsResponse = await apolloClient
        .mutate<Record<string, ObjectRecord[]>>({
          mutation: destroyManyRecordsMutation,
          variables: {
            filter: { id: { in: batchedIdToDestroy } },
          },
          optimisticResponse: skipOptimisticEffect
            ? undefined
            : {
                [mutationResponseField]: batchedIdToDestroy.map(
                  idToDestroy => ({
                    __typename: capitalize(objectNameSingular),
                    id: idToDestroy,
                  }),
                ),
              },
          update: (cache, { data }) => {
            if (skipOptimisticEffect) {
              return;
            }
            const records = data?.[mutationResponseField];

            if (!isDefined(records) || records.length === 0) {
              return;
            }

            const cachedRecords = records
              .map(record => getRecordFromCache(record.id, cache))
              .filter(isDefined);

            triggerDestroyRecordsOptimisticEffect({
              cache,
              objectMetadataItem,
              recordsToDestroy: cachedRecords,
              objectMetadataItems: objectItems,
            });
          },
        })
        .catch((error: Error) => {
          if (cachedRecords.length > 0 && !skipOptimisticEffect) {
            triggerCreateRecordsOptimisticEffect({
              cache: apolloClient.cache,
              objectMetadataItem,
              recordsToCreate: cachedRecords,
              objectMetadataItems: objectItems,
              objectPermissionsByObjectMetadataId,
            });
          }
          throw error;
        });

      const destroyedRecordsForThisBatch
        = destroyedRecordsResponse.data?.[mutationResponseField] ?? [];

      destroyedRecords.push(...destroyedRecordsForThisBatch);

      if (isDefined(delayInMsBetweenRequests)) {
        await sleep(delayInMsBetweenRequests);
      }
    }

    await refetchAggregateQueries();
    return destroyedRecords;
  };

  return { destroyManyRecords };
};
