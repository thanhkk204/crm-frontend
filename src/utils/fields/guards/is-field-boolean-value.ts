import type { FieldBooleanValue } from '@/types/fieldDataTypes';
import { isBoolean } from '@sniptt/guards';

// TODO: add zod
export const isFieldBooleanValue = (
  fieldValue: unknown,
): fieldValue is FieldBooleanValue => isBoolean(fieldValue);
