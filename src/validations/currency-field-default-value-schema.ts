import type { CurrencyCode } from '@/types/record-fields/CurrencyCode';
import { z } from 'zod';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { simpleQuotesStringSchema } from '@/utils/validation-schemas/simpleQuotesStringSchema';
import { currencyCodeSchema } from './currency-code-schema';

export const currencyFieldDefaultValueSchema = z.object({
  amountMicros: z.number().nullable(),
  currencyCode: simpleQuotesStringSchema.refine(
    (value): value is `'${CurrencyCode}'` =>
      currencyCodeSchema.safeParse(stripSimpleQuotesFromString(value)).success,
    { message: 'String is not a valid currencyCode' },
  ),
});
