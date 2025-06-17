import type { FilterableFieldType } from '@/types/fields';
import { SETTINGS_FIELD_TYPE_CONFIGS } from '@/constants/settings-field-type-configs';

export const getFilterableFieldTypeLabel = (
  filterableFieldType: FilterableFieldType,
) => {
  return SETTINGS_FIELD_TYPE_CONFIGS[filterableFieldType].label;
};
