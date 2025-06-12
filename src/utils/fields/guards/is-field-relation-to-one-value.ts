import type { FieldRelationToOneValue } from '@/types/record-fields/FieldMetadata';
import { isNull, isObject, isUndefined } from '@sniptt/guards';

// TODO: add zod
export const isFieldRelationToOneValue = (
  fieldValue: unknown,
): fieldValue is FieldRelationToOneValue =>
  !isUndefined(fieldValue) && (isObject(fieldValue) || isNull(fieldValue));
