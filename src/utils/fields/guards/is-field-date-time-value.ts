import type { FieldDateTimeValue } from '@/types/fieldDataTypes';
import { isNull, isString } from '@sniptt/guards';

// TODO: add zod
export const isFieldDateTimeValue = (
  fieldValue: unknown,
): fieldValue is FieldDateTimeValue =>
  (isString(fieldValue) && !Number.isNaN(Date.parse(fieldValue)))
  || isNull(fieldValue);
