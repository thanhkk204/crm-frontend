import type { FieldMetadataItemOption } from '@/types/graphql';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { simpleQuotesStringSchema } from '@/utils/validation-schemas/simpleQuotesStringSchema';
import { z } from 'zod';

export const multiSelectFieldDefaultValueSchema = (
  options?: FieldMetadataItemOption[],
) => {
  if (!options?.length) {
    return z.array(simpleQuotesStringSchema).nullable();
  }

  const optionValues = options.map(({ value }) => value);

  return z
    .array(
      simpleQuotesStringSchema.refine(
        value => optionValues.includes(stripSimpleQuotesFromString(value)),
        {
          message: `String is not a valid multi-select option, available options are: ${options.join(
            ', ',
          )}`,
        },
      ),
    )
    .nullable();
};
