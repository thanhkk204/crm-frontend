import type { SettingsFieldType } from '@/types/graphql';
import { SETTINGS_FIELD_TYPE_CONFIGS } from '@/constants/settings-field-type-configs';

export const getSettingsFieldTypeConfig = (fieldType: SettingsFieldType) => {
  return SETTINGS_FIELD_TYPE_CONFIGS[fieldType as SettingsFieldType];
};
