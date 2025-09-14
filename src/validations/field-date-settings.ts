import { z } from 'zod';
import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';
import { validateCustomDateFormat } from '@/utils/date/validate-custom-date-format';

export const fieldDateSettings = z.discriminatedUnion('displayFormat', [
  z.object({
    displayFormat: z.enum([
      FieldDateDisplayFormat.RELATIVE,
      FieldDateDisplayFormat.USER_SETTINGS,
    ]),
  }),
  z.object({
    displayFormat: z.literal(FieldDateDisplayFormat.CUSTOM),
    customUnicodeDateFormat: z.string().refine(validateCustomDateFormat),
  }),
]);
