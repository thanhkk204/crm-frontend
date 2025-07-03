import type { PickLiteral } from '../record-fields/pick-literal';
import type { FieldType } from '../settings/data-model/types/FieldType';

export type FilterableFieldType = PickLiteral<
  FieldType,
  | 'TEXT'
  | 'PHONES'
  | 'EMAILS'
  | 'DATE_TIME'
  | 'DATE'
  | 'NUMBER'
  | 'CURRENCY'
  | 'FULL_NAME'
  | 'LINKS'
  | 'RELATION'
  | 'ADDRESS'
  | 'SELECT'
  | 'RATING'
  | 'MULTI_SELECT'
  | 'ACTOR'
  | 'ARRAY'
  | 'RAW_JSON'
  | 'BOOLEAN'
>;
