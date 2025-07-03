import { SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS } from './settings-composite-field-type-configs';
import { SETTINGS_NON_COMPOSITE_FIELD_TYPE_CONFIGS } from './settings-non-composite-field-type-configs';

export const SETTINGS_FIELD_TYPE_CONFIGS = {
  ...SETTINGS_NON_COMPOSITE_FIELD_TYPE_CONFIGS,
  ...SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS,
};
