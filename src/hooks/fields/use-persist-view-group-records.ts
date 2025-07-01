import type { ViewGroup } from '@/generated/graphql';
import { useDestroyManyRecords } from '@/services/client/metadata/use-destroy-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useCallback } from 'react';

// type CreateViewGroupRecordsArgs = {
//   viewGroupsToCreate: ViewGroup[];
//   viewId: string;
// };
export const usePersistViewGroupRecords = () => {
  // const apolloClient = useApolloClient();

  // const { handleCreateRecord } = useCreateViewGroup();
  // const { handleUpdateRecord } = useUpdateViewGroup();

  const { destroyManyRecords } = useDestroyManyRecords({
    objectNameSingular: CoreObjectNameSingular.ViewGroup,
  });

  // const createViewGroupRecords = useCallback(
  //   ({ viewGroupsToCreate, viewId }: CreateViewGroupRecordsArgs) => {
  //     if (viewGroupsToCreate.length === 0) {
  //       return;
  //     }

  //     return createManyRecords(
  //       viewGroupsToCreate.map(viewGroup => ({
  //         ...viewGroup,
  //         viewId,
  //       })),
  //     );
  //   },
  //   [createManyRecords],
  // );

  // const updateViewGroupRecords = useCallback(
  //   async (viewGroupsToUpdate: ViewGroup[]) => {
  //     if (!viewGroupsToUpdate.length) {
  //       return;
  //     }

  //     const mutationPromises = viewGroupsToUpdate.map(viewGroup =>
  //       handleUpdateRecord(viewGroup.id, {
  //         isVisible: viewGroup.isVisible,
  //         position: viewGroup.position,
  //       }),
  //     );

  //     const mutationResults = await Promise.all(mutationPromises);

  //     // FixMe: Using useUpdateOneRecord hook that call triggerUpdateRecordsOptimisticEffect is actaully causing multiple records to be created
  //     // This is a temporary fix
  //     mutationResults.forEach(({ data }) => {
  //       const record = data?.updateViewGroup;

  //       if (!record) {
  //         return;
  //       }

  //       apolloClient.cache.modify({
  //         id: apolloClient.cache.identify({
  //           __typename: 'ViewGroup',
  //           id: record.id,
  //         }),
  //         fields: {
  //           isVisible: () => record.isVisible,
  //           position: () => record.position,
  //         },
  //       });
  //     });
  //   },
  //   [apolloClient, handleUpdateRecord],
  // );

  const deleteViewGroupRecords = useCallback(
    async (viewGroupsToDelete: ViewGroup[]) => {
      if (!viewGroupsToDelete.length) {
        return;
      }

      const recordIdsToDestroy = viewGroupsToDelete.map(
        viewGroup => viewGroup.id,
      );
      return destroyManyRecords({
        recordIdsToDestroy,
      });
    },
    [destroyManyRecords],
  );

  return {
    // createViewGroupRecords,
    // updateViewGroupRecords,
    deleteViewGroupRecords,
  };
};
