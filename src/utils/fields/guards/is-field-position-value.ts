import type { FieldPositionMetadata } from '@/types/record-fields/FieldMetadata';
import { isNumber } from '@sniptt/guards';

// TODO: add zod
export const isFieldPhoneValue = (
  fieldValue: unknown,
): fieldValue is FieldPositionMetadata =>
  isNumber(fieldValue) || fieldValue === 'first' || fieldValue === 'last';
