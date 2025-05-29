import type { FieldMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { FieldMetadataType } from '@/generated/graphql';
import { isDefined } from '@/utils/isDefined';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';

export const shouldFieldBeQueried = ({
  field,
  recordGqlFields,
}: {
  field: Pick<FieldMetadataItem, 'name' | 'type'>;
  objectRecord?: ObjectRecord;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
}): any => {
  if (
    isUndefinedOrNull(recordGqlFields)
    && field.type !== FieldMetadataType.RELATION
  ) {
    return true;
  }
  if (
    isDefined(recordGqlFields)
    && isDefined(recordGqlFields[field.name])
    && recordGqlFields[field.name] !== false
  ) {
    return true;
  }

  return false;
};
