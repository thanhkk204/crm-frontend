import type { FieldType } from '@/types/settings/data-model/types/FieldType';
import { COMPOSITE_FIELD_TYPES } from '@/types/graphql';

export const isCompositeField = (type: FieldType): boolean =>
  COMPOSITE_FIELD_TYPES.includes(type as any);
