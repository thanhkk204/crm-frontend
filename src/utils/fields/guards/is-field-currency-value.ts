import type { FieldCurrencyValue } from '@/types/fieldDataTypes';
import { z } from 'zod';
import { CurrencyCode } from '@/types/record-fields/CurrencyCode';

const currencySchema = z.object({
  currencyCode: z.nativeEnum(CurrencyCode).nullable(),
  amountMicros: z.number().nullable(),
});

export const isFieldCurrencyValue = (
  fieldValue: unknown,
): fieldValue is FieldCurrencyValue =>
  currencySchema.safeParse(fieldValue).success;
