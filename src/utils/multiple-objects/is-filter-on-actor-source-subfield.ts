import type { FieldActorValue } from '@/types/record-fields/FieldMetadata';

export const isFilterOnActorSourceSubField = (
  subFieldName?: string | null | undefined,
) => {
  return subFieldName === ('source' satisfies keyof FieldActorValue);
};
