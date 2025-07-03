import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { isDefined } from '../isDefined';
import { getFieldIdentifierType } from './get-field-identifier-type';

export const getSettingsObjectFieldType = (
  objectMetadataItem: ObjectMetadataItem,
  fieldMetadataItem: FieldMetadataItem,
) => {
  const variant = objectMetadataItem.isCustom ? 'identifier' : 'field-type';

  const identifierType = getFieldIdentifierType(
    fieldMetadataItem,
    objectMetadataItem,
  );

  if (variant === 'field-type') {
    return objectMetadataItem.isRemote
      ? 'Remote'
      : fieldMetadataItem.isCustom
        ? 'Custom'
        : 'Standard';
  } else {
    return isDefined(identifierType)
      ? identifierType === 'label'
        ? 'Record text'
        : 'Record image'
      : null;
  }
};
