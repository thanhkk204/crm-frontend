import type {
  UpdateOneObjectMetadataItemMutation,
  UpdateOneObjectMetadataItemMutationVariables,
} from '@/generated-metadata/graphql';

import type { UpdateOneObjectInput } from '@/generated/graphql';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { UPDATE_ONE_OBJECT_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

// TODO: Slice the Apollo store synchronously in the update function instead of subscribing, so we can use update after read in the same function call
export const useUpdateOneObjectMetadataItem = () => {
  const router = useRouter();
  const [mutate, { loading }] = useMutation<
    UpdateOneObjectMetadataItemMutation,
    UpdateOneObjectMetadataItemMutationVariables
  >(UPDATE_ONE_OBJECT_METADATA_ITEM, {
    client: apolloClientMetadata ?? undefined,
  });

  const updateOneObjectMetadataItem = async ({
    idToUpdate,
    updatePayload,
  }: {
    idToUpdate: UpdateOneObjectInput['id'];
    updatePayload: UpdateOneObjectInput['update'];
  }) => {
    const result = await mutate({
      variables: {
        idToUpdate,
        updatePayload,
      },
      onCompleted: () => {
        router.refresh();
      },
    });

    return result;
  };

  return {
    updateOneObjectMetadataItem,
    loading,
  };
};
