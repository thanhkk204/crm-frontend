import type { FieldMetadataItem } from '@/types/graphql';

export const getRelationObjectMetadataNameSingular = ({
  field,
}: {
  field?: FieldMetadataItem;
}): string | undefined => {
  return field?.relation?.targetObjectMetadata.nameSingular;
};
