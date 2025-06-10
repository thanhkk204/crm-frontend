import type { DeleteOneRelationMetadataItemMutation, DeleteOneRelationMetadataItemMutationVariables } from '@/generated-metadata/graphql';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { DELETE_ONE_RELATION_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

export const useDeleteOneRelationMetadataItem = () => {
  const router = useRouter();
  const [mutate] = useMutation<
    DeleteOneRelationMetadataItemMutation,
    DeleteOneRelationMetadataItemMutationVariables
  >(DELETE_ONE_RELATION_METADATA_ITEM, {
    client: apolloClientMetadata,
  });

  const deleteOneRelationMetadataItem = async (
    idToDelete: DeleteOneRelationMetadataItemMutationVariables['idToDelete'],
  ) => {
    const result = await mutate({
      variables: {
        idToDelete,
      },
    });
    router.refresh();

    return result;
  };

  return {
    deleteOneRelationMetadataItem,
  };
};
