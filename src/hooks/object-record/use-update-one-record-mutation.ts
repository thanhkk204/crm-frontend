import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { gql } from '@apollo/client';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { capitalize } from '@/utils/capitalize';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { getUpdateOneRecordMutationResponseField } from '@/utils/get-update-one-record-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { useObjectPermissions } from './use-object-permissions';

export const useUpdateOneRecordMutation = ({
  objectNameSingular,
  recordGqlFields,
  computeReferences = false,
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  computeReferences?: boolean;
}) => {
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();
  const { objectItems: objectMetadataItems, handleFindObjItems }
    = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;

  if (isUndefinedOrNull(objectMetadataItem)) {
    return { updateOneRecordMutation: EMPTY_MUTATION };
  }

  const appliedRecordGqlFields
    = recordGqlFields
      ?? generateDepthOneRecordGqlFields({
        objectMetadataItem,
      });

  const capitalizedObjectName = capitalize(objectMetadataItem.nameSingular);

  const mutationResponseField = getUpdateOneRecordMutationResponseField(
    objectMetadataItem.nameSingular,
  );

  const updateOneRecordMutation = gql`
    mutation UpdateOne${capitalizedObjectName}($idToUpdate: UUID!, $input: ${capitalizedObjectName}UpdateInput!)  {
       ${mutationResponseField}(id: $idToUpdate, data: $input) ${mapObjectMetadataToGraphQLQuery(
          {
            objectMetadataItems,
            objectMetadataItem,
            computeReferences,
            recordGqlFields: appliedRecordGqlFields,
            objectPermissionsByObjectMetadataId,
          },
        )}
    }
  `;

  return {
    updateOneRecordMutation,
  };
};
