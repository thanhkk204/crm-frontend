import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlFields } from '@/types/graphql/record/RecordGqlFields';
import { isRecordGqlFieldsNode } from '@/utils/isRecordGqlFieldsNode';
import { mapFieldMetadataToGraphQLQuery } from '@/utils/mapFieldMetadataToGraphQLQuery';
import { shouldFieldBeQueried } from '@/utils/shouldFieldBeQueried';

type MapObjectMetadataToGraphQLQueryArgs = {
  objectMetadataItems: ObjectMetadataItem[];
  objectMetadataItem: Pick<ObjectMetadataItem, 'nameSingular' | 'fields'>;
  recordGqlFields?: RecordGqlFields;
  computeReferences?: boolean;
  isRootLevel?: boolean;
};
export const mapObjectMetadataToGraphQLQuery = ({
  objectMetadataItems,
  objectMetadataItem,
  recordGqlFields,
  computeReferences = false,
  isRootLevel = true,
}: MapObjectMetadataToGraphQLQueryArgs): string => {
  const fieldsThatShouldBeQueried
    = objectMetadataItem?.fields
      .filter(field => field.isActive)
      .sort((fieldA, fieldB) => fieldA.name.localeCompare(fieldB.name))
      .filter(field =>
        shouldFieldBeQueried({
          field,
          recordGqlFields,
        }),
      ) ?? [];

  if (!isRootLevel && computeReferences) {
    return `{
      __ref
    }`;
  }

  return `{
__typename
${fieldsThatShouldBeQueried
  .map((field) => {
    const currentRecordGqlFields = recordGqlFields?.[field.name];
    const relationRecordGqlFields = isRecordGqlFieldsNode(
      currentRecordGqlFields,
    )
      ? currentRecordGqlFields
      : undefined;
    return mapFieldMetadataToGraphQLQuery({
      objectMetadataItems,
      field,
      relationRecordGqlFields,
      computeReferences,
    });
  })
  .join('\n')}
}`;
};
