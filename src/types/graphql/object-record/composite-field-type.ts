import type { PickLiteral } from '@/types/record-fields/pick-literal';
import type { FieldType } from '@/types/settings/data-model/types/FieldType';

// TODO: add to future fullstack shared package
export const COMPOSITE_FIELD_TYPES = [
  'CURRENCY',
  'EMAILS',
  'LINKS',
  'ADDRESS',
  'PHONES',
  'FULL_NAME',
  'ACTOR',
  'RICH_TEXT_V2',
] as const;

type CompositeFieldTypeBaseLiteral = (typeof COMPOSITE_FIELD_TYPES)[number];

export type CompositeFieldType = PickLiteral<
  FieldType,
  CompositeFieldTypeBaseLiteral
>;
