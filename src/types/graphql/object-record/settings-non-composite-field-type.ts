import type { NonCompositeFieldType } from './non-composite-field-type';
import type { SettingsFieldType } from './settings-field-type';

export type SettingsNonCompositeFieldType = Extract<
  NonCompositeFieldType,
  SettingsFieldType
>;
