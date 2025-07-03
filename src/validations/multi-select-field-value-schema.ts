import type { FieldMultiSelectValue } from '@/types/record-fields/FieldMetadata';
import { z } from 'zod';

export const multiSelectFieldValueSchema = (
  options?: string[],
): z.ZodType<FieldMultiSelectValue> =>
  options?.length
    ? z.array(z.enum(options as [string, ...string[]])).nullable()
    : z.array(z.string()).nullable();
