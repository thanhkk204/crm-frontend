import type { FieldEmailsValue } from '@/types/fieldDataTypes';
import { z } from 'zod';

export const emailsSchema = z.object({
  primaryEmail: z.string(),
  additionalEmails: z.array(z.string()).nullable(),
}) satisfies z.ZodType<FieldEmailsValue>;

export const isFieldEmailsValue = (
  fieldValue: unknown,
): fieldValue is FieldEmailsValue => emailsSchema.safeParse(fieldValue).success;
