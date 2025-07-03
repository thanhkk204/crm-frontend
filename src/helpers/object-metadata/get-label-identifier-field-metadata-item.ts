import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { isLabelIdentifierField } from './is-label-identifier-field';

export const getLabelIdentifierFieldMetadataItem = (
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    'fields' | 'labelIdentifierFieldMetadataId'
  >,
): FieldMetadataItem | undefined =>
  objectMetadataItem.fields.find(fieldMetadataItem =>
    isLabelIdentifierField({
      fieldMetadataItem,
      objectMetadataItem,
    }),
  );
