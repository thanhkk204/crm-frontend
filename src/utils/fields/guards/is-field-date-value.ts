import type { FieldDateValue } from '@/types/fieldDataTypes';
import { isNull, isString } from '@sniptt/guards';

// TODO: add zod
export const isFieldDateValue = (
  fieldValue: unknown,
): fieldValue is FieldDateValue =>
  (isString(fieldValue) && !Number.isNaN(Date.parse(fieldValue)))
  || isNull(fieldValue);
