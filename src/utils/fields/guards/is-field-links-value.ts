import type { FieldLinksValue } from '@/types/fieldDataTypes';
import { absoluteUrlSchema } from '@/validations/absolute-url-schema';
import { z } from 'zod';

export const linksSchema = z.object({
  primaryLinkLabel: z.string(),
  primaryLinkUrl: absoluteUrlSchema.or(z.string().length(0)),
  secondaryLinks: z
    .array(z.object({ label: z.string(), url: absoluteUrlSchema }))
    .nullable(),
}) satisfies z.ZodType<FieldLinksValue>;

export const isFieldLinksValue = (
  fieldValue: unknown,
): fieldValue is FieldLinksValue => linksSchema.safeParse(fieldValue).success;
