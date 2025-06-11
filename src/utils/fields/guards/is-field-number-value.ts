import type { FieldNumberValue } from '@/types/fieldDataTypes';
import { isNull, isNumber } from '@sniptt/guards';

// TODO: add zod
export const isFieldNumberValue = (
  fieldValue: unknown,
): fieldValue is FieldNumberValue => isNull(fieldValue) || isNumber(fieldValue);
