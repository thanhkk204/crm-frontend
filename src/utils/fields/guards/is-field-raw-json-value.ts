import type { FieldJsonValue, Json } from '@/types/record-fields/FieldMetadata';
import { z } from 'zod';

// See https://zod.dev/?id=json-type
const literalSchema = z.union([z.string(), z.number(), z.boolean(), z.null()]);
const jsonSchema: z.ZodType<Json> = z.lazy(() =>
  z.union([literalSchema, z.array(jsonSchema), z.record(jsonSchema)]),
);

export const jsonWithoutLiteralsSchema: z.ZodType<FieldJsonValue> = z.union([
  z.null(), // Exclude literal values other than null
  z.array(jsonSchema),
  z.record(jsonSchema),
]);

export const isFieldRawJsonValue = (
  fieldValue: unknown,
): fieldValue is FieldJsonValue =>
  jsonWithoutLiteralsSchema.safeParse(fieldValue).success;
