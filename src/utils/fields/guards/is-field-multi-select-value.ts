import type { FieldMultiSelectValue } from '@/types/record-fields/FieldMetadata';
import { multiSelectFieldValueSchema } from '@/validations/multi-select-field-value-schema';

export const isFieldMultiSelectValue = (
  fieldValue: unknown,
  options?: string[],
): fieldValue is FieldMultiSelectValue => {
  return multiSelectFieldValueSchema(options).safeParse(fieldValue).success;
};
