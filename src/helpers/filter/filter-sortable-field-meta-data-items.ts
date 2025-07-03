import type { FieldMetadataItem } from '@/types/graphql';
import { SORTABLE_FIELD_METADATA_TYPES } from '@/constants/sortable-field-metadata-types';

export const filterSortableFieldMetadataItems = (field: FieldMetadataItem) => {
  const isSystemField = field.isSystem;
  const isFieldActive = field.isActive;

  const isFieldTypeSortable = SORTABLE_FIELD_METADATA_TYPES.includes(
    field.type,
  );

  return !isSystemField && isFieldActive && isFieldTypeSortable;
};
