import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { useObjectMetadataItems } from '@/hooks/object-metadata/use-object-metadata-Items';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { getCreateOneRecordMutationResponseField } from '@/utils/get-create-one-record-mutation-response-field';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import gql from 'graphql-tag';
import { capitalize } from 'lodash-es';

export const useCreateOneRecordMutation = ({
  objectNameSingular,
  recordGqlFields,
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
}) => {
  const { objectMetadataItems } = useObjectMetadataItems();
  const objectMetadataItem = objectMetadataItems?.find(
    item => item.nameSingular === objectNameSingular,
  ) as ObjectMetadataItem;

  const appliedRecordGqlFields
    = recordGqlFields
      ?? generateDepthOneRecordGqlFields({
        objectMetadataItem,
      });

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
      })}
    }
  `;

  return {
    createOneRecordMutation,
  };
};
