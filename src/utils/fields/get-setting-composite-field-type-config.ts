import { SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS } from '@/constants/settings-composite-field-type-configs';

export const getSettingCompositeFieldTypeConfig = (type?: string) => {
  return type
    ? SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS[
      type as keyof typeof SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS
    ]?.filterableSubFields
      ?.sort((a, b) => a.localeCompare(b))
    : [];
};
