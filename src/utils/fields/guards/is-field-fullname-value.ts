import type { FieldFullNameValue } from '@/types/fieldDataTypes';
import { z } from 'zod';

const fullnameSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
});

export const isFieldFullNameValue = (
  fieldValue: unknown,
): fieldValue is FieldFullNameValue =>
  fullnameSchema.safeParse(fieldValue).success;
