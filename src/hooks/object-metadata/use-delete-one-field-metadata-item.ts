import type {
  DeleteOneFieldMetadataItemMutation,
  DeleteOneFieldMetadataItemMutationVariables,
} from '@/generated-metadata/graphql';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { DELETE_ONE_FIELD_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { FIND_MANY_OBJECT_METADATA_ITEMS } from '@/services/graphql/object-metadata/queries/find-many-object-metadata-items';

export const useDeleteOneFieldMetadataItem = () => {
  const router = useRouter();
  const [mutate] = useMutation<
    DeleteOneFieldMetadataItemMutation,
    DeleteOneFieldMetadataItemMutationVariables
  >(DELETE_ONE_FIELD_METADATA_ITEM, {
    client: apolloClientMetadata,
    refetchQueries: [
      {
        query: FIND_MANY_OBJECT_METADATA_ITEMS,
        variables: {},
      },
    ],
    awaitRefetchQueries: true,
  });

  const deleteOneFieldMetadataItem = async (
    idToDelete: DeleteOneFieldMetadataItemMutationVariables['idToDelete'],
  ) => {
    const result = await mutate({
      variables: {
        idToDelete,
      },
    });

    // Invalidate Apollo cache to ensure fresh data
    await apolloClientMetadata.resetStore();

    router.refresh();

    return result;
  };

  return {
    deleteOneFieldMetadataItem,
  };
};
