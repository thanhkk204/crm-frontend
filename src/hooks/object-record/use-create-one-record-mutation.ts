import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import gql from 'graphql-tag';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { capitalize } from '@/utils/capitalize';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { getCreateOneRecordMutationResponseField } from '@/utils/get-create-one-record-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { useObjectPermissions } from './use-object-permissions';

export const useCreateOneRecordMutation = ({
  objectNameSingular,
  recordGqlFields,
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
}) => {
  const { objectItems: objectMetadataItems, handleFindObjItems }
    = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;

  const appliedRecordGqlFields
    = recordGqlFields
      ?? generateDepthOneRecordGqlFields({
        objectMetadataItem,
      });
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();

  if (isUndefinedOrNull(objectMetadataItem)) {
    return { createOneRecordMutation: EMPTY_MUTATION };
  }

  const capitalizedObjectName = capitalize(objectMetadataItem.nameSingular);

  const mutationResponseField = getCreateOneRecordMutationResponseField(
    objectMetadataItem.nameSingular,
  );

  const createOneRecordMutation = gql`
    mutation CreateOne${capitalizedObjectName}($input: ${capitalizedObjectName}CreateInput!)  {
      ${mutationResponseField}(data: $input) ${mapObjectMetadataToGraphQLQuery({
        objectMetadataItems,
        objectMetadataItem,
        recordGqlFields: appliedRecordGqlFields,
        objectPermissionsByObjectMetadataId,
      })}
    }
  `;

  return {
    createOneRecordMutation,
  };
};
