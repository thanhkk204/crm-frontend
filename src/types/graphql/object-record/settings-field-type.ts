import type { SettingsExcludedFieldType } from './settings-excluded-field-type';
import type { ExcludeLiteral } from '@/types/record-fields/exclude-literal';
import type { FieldType } from '@/types/settings/data-model/types/FieldType';

export type SettingsFieldType = ExcludeLiteral<
  FieldType,
  SettingsExcludedFieldType
>;
