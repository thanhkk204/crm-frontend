import type { RecordGqlFields } from '@/types/graphql/record/RecordGqlFields';
import { isDefined } from '@/utils/isDefined';

export const isRecordGqlFieldsNode = (
  recordGql: RecordGqlFields | boolean | undefined,
): recordGql is RecordGqlFields =>
  isDefined(recordGql)
  && typeof recordGql === 'object'
  && recordGql !== null
  && !Array.isArray(recordGql);
