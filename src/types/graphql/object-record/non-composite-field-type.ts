import type { CompositeFieldType } from './composite-field-type';
import type { ExcludeLiteral } from '@/types/record-fields/exclude-literal';
import type { FieldType } from '@/types/settings/data-model/types/FieldType';

export type NonCompositeFieldType = ExcludeLiteral<
  FieldType,
  CompositeFieldType
>;
