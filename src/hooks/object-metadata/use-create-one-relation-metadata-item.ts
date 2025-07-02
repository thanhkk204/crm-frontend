import type {
  CreateOneFieldMetadataItemMutation,
  CreateOneFieldMetadataItemMutationVariables,
} from '@/generated-metadata/graphql';
import type { CreateFieldInput } from '@/generated/graphql';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { CREATE_ONE_FIELD_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { FIND_MANY_OBJECT_METADATA_ITEMS } from '@/services/graphql/object-metadata/queries/find-many-object-metadata-items';

import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

export const useCreateOneRelationMetadataItem = () => {
  const router = useRouter();

  const [mutate] = useMutation<
    CreateOneFieldMetadataItemMutation,
    CreateOneFieldMetadataItemMutationVariables
  >(CREATE_ONE_FIELD_METADATA_ITEM, {
    client: apolloClientMetadata,
    refetchQueries: [
      {
        query: FIND_MANY_OBJECT_METADATA_ITEMS,
        variables: {},
        fetchPolicy: 'network-only',
      },
    ],
    awaitRefetchQueries: true,
  });

  const createOneRelationMetadataItem = async (
    input: CreateFieldInput,
  ) => {
    try {
      const result = await mutate({
        variables: {
          input: { field: input },
        },
      });

      // Force a soft refresh of the page data
      router.refresh();

      return result;
    } catch (error) {
      console.error('Error creating relation metadata:', error);
      throw error;
    }
  };

  return {
    createOneRelationMetadataItem,
  };
};
