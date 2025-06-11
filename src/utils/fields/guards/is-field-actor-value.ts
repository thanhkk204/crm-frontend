import type { FieldActorValue } from '@/utils/compute-optimistic-create-record-base-record-input';
import { FieldActorValueSchema } from '@/utils/compute-optimistic-create-record-base-record-input';

export const isFieldActorValue = (
  fieldValue: unknown,
): fieldValue is FieldActorValue =>
  FieldActorValueSchema.safeParse(fieldValue).success;
