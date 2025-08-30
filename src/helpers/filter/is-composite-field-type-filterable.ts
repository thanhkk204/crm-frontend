import type { FieldType } from '@/types/settings/data-model/types/FieldType';
import { FieldMetadataType } from '@/generated/graphql';

type CompositeFilterableFieldType = Extract<FieldType, 'ACTOR' | 'FULL_NAME'>;

export const isCompositeFieldTypeSubFieldsFilterable = (
  fieldType: FieldType,
): fieldType is CompositeFilterableFieldType => {
  return (
    [
      FieldMetadataType.ACTOR,
      FieldMetadataType.FULL_NAME,
    ] satisfies CompositeFilterableFieldType[]
  ).includes(fieldType as any);
};
