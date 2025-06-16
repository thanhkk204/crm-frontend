import type { UpdateOneFieldMetadataItemMutation, UpdateOneFieldMetadataItemMutationVariables } from '@/generated-metadata/graphql';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { UPDATE_ONE_FIELD_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

export const useUpdateOneFieldMetadataItem = () => {
  const router = useRouter();

  const [mutate, { loading }] = useMutation<
    UpdateOneFieldMetadataItemMutation,
    UpdateOneFieldMetadataItemMutationVariables
  >(UPDATE_ONE_FIELD_METADATA_ITEM, {
    client: apolloClientMetadata ?? undefined,
  });

  const updateOneFieldMetadataItem = async ({
    objectMetadataId,
    fieldMetadataIdToUpdate,
    updatePayload,
    onCompleted,
  }: {
    objectMetadataId: string;
    fieldMetadataIdToUpdate: UpdateOneFieldMetadataItemMutationVariables['idToUpdate'];
    updatePayload: Pick<
      UpdateOneFieldMetadataItemMutationVariables['updatePayload'],
      | 'description'
      | 'icon'
      | 'isActive'
      | 'label'
      | 'name'
      | 'defaultValue'
      | 'options'
      | 'isLabelSyncedWithName'
    >;
    onCompleted?: () => void;
  }) => {
    console.warn('🚀 ~ useUpdateOneFieldMetadataItem ~     objectMetadataId,:', objectMetadataId);
    const result = await mutate({
      variables: {
        idToUpdate: fieldMetadataIdToUpdate,
        updatePayload,
      },
      onCompleted,
    });
    router.refresh();
    return result;
  };

  return {
    updateOneFieldMetadataItem,
    loading,
  };
};
