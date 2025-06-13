import type { SettingsFieldType } from '@/types/graphql';
import type { FieldType } from '@/types/settings/data-model/types/FieldType';
import { SETTINGS_FIELD_TYPE_CONFIGS } from '@/constants/settings-field-type-configs';

export const isFieldTypeSupportedInSettings = (
  fieldType: FieldType,
): fieldType is SettingsFieldType => fieldType in SETTINGS_FIELD_TYPE_CONFIGS;
