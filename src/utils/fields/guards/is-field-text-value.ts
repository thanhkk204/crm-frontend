import type { FieldTextValue } from '@/types/fieldDataTypes';
import { isString } from '@sniptt/guards';

// TODO: add zod
export const isFieldTextValue = (
  fieldValue: unknown,
): fieldValue is FieldTextValue => isString(fieldValue);
