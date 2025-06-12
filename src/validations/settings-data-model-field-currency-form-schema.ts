import { z } from 'zod';
import { currencyFieldDefaultValueSchema } from './currency-field-default-value-schema';

export const settingsDataModelFieldCurrencyFormSchema = z.object({
  defaultValue: currencyFieldDefaultValueSchema,
});
