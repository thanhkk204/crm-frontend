import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { capitalize } from '@/utils/capitalize';
import { getDeleteManyRecordsMutationResponseField } from '@/utils/graphql/get-delete-many-records-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import gql from 'graphql-tag';
import { EMPTY_MUTATION } from '../object-record/empty-mutation';

export const useDeleteManyRecordsMutation = ({
  objectNameSingular,
}: {
  objectNameSingular: string;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();

  const objectMetadataItem = handleFindObjItems(objectNameSingular);

  if (isUndefinedOrNull(objectMetadataItem)) {
    return { deleteManyRecordsMutation: EMPTY_MUTATION };
  }

  const capitalizedObjectName = capitalize(objectMetadataItem.namePlural);

  const mutationResponseField = getDeleteManyRecordsMutationResponseField(
    objectMetadataItem.namePlural,
  );

  const deleteManyRecordsMutation = gql`
    mutation DeleteMany${capitalizedObjectName}($filter: ${capitalize(
      objectMetadataItem.nameSingular,
    )}FilterInput!)  {
      ${mutationResponseField}(filter: $filter) {
        id
      }
    }
  `;

  return {
    deleteManyRecordsMutation,
  };
};
