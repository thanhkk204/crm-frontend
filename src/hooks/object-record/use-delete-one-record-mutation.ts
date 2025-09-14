import gql from 'graphql-tag';
import { capitalize } from 'lodash-es';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { getDeleteOneRecordMutationResponseField } from '@/utils/get-delete-one-record-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { mapSoftDeleteFieldsToGraphQLQuery } from '@/utils/map-soft-delete-fields-to-graphql-query';
import { EMPTY_MUTATION } from './empty-mutation';

export const useDeleteOneRecordMutation = ({
  objectNameSingular,
}: {
  objectNameSingular: string;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(objectNameSingular);

  if (isUndefinedOrNull(objectMetadataItem)) {
    return { deleteOneRecordMutation: EMPTY_MUTATION };
  }

  const capitalizedObjectName = capitalize(objectMetadataItem.nameSingular);

  const mutationResponseField = getDeleteOneRecordMutationResponseField(
    objectMetadataItem.nameSingular,
  );

  const deleteOneRecordMutation = gql`
  mutation DeleteOne${capitalizedObjectName}($idToDelete: UUID!) {
    ${mutationResponseField}(id: $idToDelete)
    ${mapSoftDeleteFieldsToGraphQLQuery(objectMetadataItem)}
  }
`;

  return {
    deleteOneRecordMutation,
  };
};
