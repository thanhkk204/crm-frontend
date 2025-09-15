import type { FieldRatingValue } from '@/types/record-fields/FieldMetadata';
import { z } from 'zod';
import { RATING_VALUES } from '@/types/record-fields/FieldMetadata';

const ratingSchema = z.string().pipe(z.enum(RATING_VALUES));

export const isFieldRatingValue = (
  fieldValue: unknown,
): fieldValue is FieldRatingValue => ratingSchema.safeParse(fieldValue).success;
