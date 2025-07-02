import type { FieldMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { FieldMetadataType } from '@/generated/graphql';
import { isDefined } from '@/utils/isDefined';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { isFieldRelation } from './fields/guards/is-field-relation';

export const shouldFieldBeQueried = ({
  gqlField,
  fieldMetadata,
  recordGqlFields,
}: {
  gqlField: string;
  fieldMetadata: Pick<FieldMetadataItem, 'name' | 'type' | 'settings'>;
  objectRecord?: ObjectRecord;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
}): any => {
  const isJoinColumn: boolean
    = isFieldRelation(fieldMetadata)
      && fieldMetadata.settings.joinColumnName === gqlField;

  if (
    isUndefinedOrNull(recordGqlFields)
    && (fieldMetadata.type !== FieldMetadataType.RELATION || isJoinColumn)
  ) {
    return true;
  }

  if (
    isDefined(recordGqlFields)
    && isDefined(recordGqlFields[gqlField])
    && recordGqlFields[gqlField] !== false
  ) {
    return true;
  }

  return false;
};
