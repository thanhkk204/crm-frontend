import type { FieldSelectValue } from '@/types/record-fields/FieldMetadata';
import { selectFieldValueSchema } from '@/validations/select-field-value-schema';

export const isFieldSelectValue = (
  fieldValue: unknown,
  options?: string[],
): fieldValue is FieldSelectValue =>
  selectFieldValueSchema(options).safeParse(fieldValue).success;
