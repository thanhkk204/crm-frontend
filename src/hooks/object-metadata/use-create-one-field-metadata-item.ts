import type { CreateFieldInput, CreateOneFieldMetadataItemMutation, CreateOneFieldMetadataItemMutationVariables } from '@/generated-metadata/graphql';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { CREATE_ONE_FIELD_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

export const useCreateOneFieldMetadataItem = () => {
  const router = useRouter();
  const [mutate] = useMutation<
    CreateOneFieldMetadataItemMutation,
    CreateOneFieldMetadataItemMutationVariables
  >(CREATE_ONE_FIELD_METADATA_ITEM, {
    client: apolloClientMetadata,
  });

  const createOneFieldMetadataItem = async (input: CreateFieldInput) => {
    const result = await mutate({
      variables: {
        input: {
          field: input,
        },
      },
    });
    router.refresh();
    return result;
  };

  return {
    createOneFieldMetadataItem,
  };
};
