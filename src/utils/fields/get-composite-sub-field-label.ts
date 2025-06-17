import type { CompositeFieldType } from '@/types/graphql';
import { SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS } from '@/constants/settings-composite-field-type-configs';

export const getCompositeSubFieldLabel = (
  compositeFieldType: CompositeFieldType,
  subFieldName: (typeof SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS)[CompositeFieldType]['subFields'][number],
): string => {
  return (
    SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS[compositeFieldType]
      .labelBySubField as any
  )[subFieldName];
};
