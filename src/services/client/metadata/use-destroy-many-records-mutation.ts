import gql from 'graphql-tag';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { capitalize } from '@/utils/capitalize';
import { getDestroyManyRecordsMutationResponseField } from '@/utils/fields/get-destroy-many-records-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';

export const useDestroyManyRecordsMutation = ({
  objectNameSingular,
}: {
  objectNameSingular: string;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(objectNameSingular);
  if (isUndefinedOrNull(objectMetadataItem)) {
    return { destroyManyRecordsMutation: EMPTY_MUTATION };
  }

  const capitalizedObjectName = capitalize(objectMetadataItem.namePlural);

  const mutationResponseField = getDestroyManyRecordsMutationResponseField(
    objectMetadataItem.namePlural,
  );

  const destroyManyRecordsMutation = gql`
    mutation DestroyMany${capitalizedObjectName}($filter: ${capitalize(
      objectMetadataItem.nameSingular,
    )}FilterInput!)  {
      ${mutationResponseField}(filter: $filter) {
        id
      }
    }
  `;

  return {
    destroyManyRecordsMutation,
  };
};
