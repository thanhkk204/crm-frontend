import type { ObjectMetadataItemsQuery } from '@/generated-metadata/graphql';
import client from '@/configs/apollo-client-metadata';
import { FIND_MANY_OBJECT_METADATA_ITEMS } from '@/services/graphql/object-metadata/queries/find-many-object-metadata-items';
// import { isDeeplyEqual } from '~/utils/isDeeplyEqual';

type FetchPolicy = 'network-only' | 'cache-first';

export const useRefreshObjectMetadataItems = (
  fetchPolicy: FetchPolicy = 'cache-first',
) => {
  const refreshObjectMetadataItems = async () => {
    const result = await client.query<ObjectMetadataItemsQuery>({
      query: FIND_MANY_OBJECT_METADATA_ITEMS,
      variables: {},
      fetchPolicy,
    });
    console.warn('🚀 ~ refreshObjectMetadataItems ~ result:', result);

    // const objectMetadataItems
    //   = mapPaginatedObjectMetadataItemsToObjectMetadataItems({
    //     pagedObjectMetadataItems: result.data,
    //   });

    // replaceObjectMetadataItemIfDifferent(objectMetadataItems);

    // return objectMetadataItems;
  };

  // const replaceObjectMetadataItemIfDifferent = useRecoilCallback(
  //   ({ set, snapshot }) =>
  //     (toSetObjectMetadataItems: ObjectMetadataItem[]) => {
  //       if (
  //         !isDeeplyEqual(
  //           snapshot.getLoadable(objectMetadataItemsState).getValue(),
  //           toSetObjectMetadataItems,
  //         )
  //         && toSetObjectMetadataItems.length > 0
  //       ) {
  //         set(objectMetadataItemsState, toSetObjectMetadataItems);
  //         set(isAppWaitingForFreshObjectMetadataState, false);
  //       }
  //     },
  //   [],
  // );

  return {
    refreshObjectMetadataItems,
  };
};
