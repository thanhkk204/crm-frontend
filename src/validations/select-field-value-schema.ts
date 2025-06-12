import type { FieldSelectValue } from '@/types/record-fields/FieldMetadata';
import { z } from 'zod';

export const selectFieldValueSchema = (
  options?: string[],
): z.ZodType<FieldSelectValue> =>
  options?.length
    ? z.enum(options as [string, ...string[]]).nullable()
    : z.string().nullable();
