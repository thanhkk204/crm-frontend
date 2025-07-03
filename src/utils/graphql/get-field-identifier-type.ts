import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { FieldIdentifierType } from '@/types/graphql/object-record/field-identifier-type';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';

export const getFieldIdentifierType = (
  activeFieldMetadatItem: FieldMetadataItem,
  activeObjectMetadataItem: ObjectMetadataItem,
): FieldIdentifierType | undefined => {
  const fieldIsLabelIdentifier = isLabelIdentifierField({
    fieldMetadataItem: activeFieldMetadatItem,
    objectMetadataItem: activeObjectMetadataItem,
  });

  if (fieldIsLabelIdentifier) {
    return 'label';
  }

  const fieldIsImageIdentifier
    = activeObjectMetadataItem.imageIdentifierFieldMetadataId
      === activeFieldMetadatItem.id;

  if (fieldIsImageIdentifier) {
    return 'image';
  }

  return undefined;
};
