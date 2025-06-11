import type { FieldRelationFromManyValue } from '@/types/record-fields/FieldMetadata';
import { isNull, isObject, isUndefined } from '@sniptt/guards';

// TODO: add zod
export const isFieldRelationFromManyValue = (
  fieldValue: unknown,
): fieldValue is FieldRelationFromManyValue =>
  !isUndefined(fieldValue) && (isObject(fieldValue) || isNull(fieldValue));
