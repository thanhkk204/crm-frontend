import type {
  CreateOneRelationMetadataItemMutation,
  CreateOneRelationMetadataItemMutationVariables,
} from '@/generated-metadata/graphql';
import type { FormatRelationMetadataInputParams } from '@/utils/object-metadata/format-relation-metadata-input';
import apolloClientMetadata from '@/configs/apollo-client-metadata';
import { CREATE_ONE_RELATION_METADATA_ITEM } from '@/services/graphql/object-metadata/mutations/create-one-object-metadata-item';
import { FIND_MANY_OBJECT_METADATA_ITEMS } from '@/services/graphql/object-metadata/queries/find-many-object-metadata-items';
import {
  formatRelationMetadataInput,

} from '@/utils/object-metadata/format-relation-metadata-input';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

export const useCreateOneRelationMetadataItem = () => {
  const router = useRouter();

  const [mutate] = useMutation<
    CreateOneRelationMetadataItemMutation,
    CreateOneRelationMetadataItemMutationVariables
  >(CREATE_ONE_RELATION_METADATA_ITEM, {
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
    input: FormatRelationMetadataInputParams,
  ) => {
    try {
      const result = await mutate({
        variables: {
          input: { relationMetadata: formatRelationMetadataInput(input) },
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
