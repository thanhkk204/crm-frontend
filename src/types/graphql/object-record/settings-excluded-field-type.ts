import type { PickLiteral } from '@/types/record-fields/pick-literal';
import type { FieldType } from '@/types/settings/data-model/types/FieldType';

export type SettingsExcludedFieldType = PickLiteral<
  FieldType,
  'POSITION' | 'TS_VECTOR' | 'RICH_TEXT' | 'RICH_TEXT_V2'
>;
