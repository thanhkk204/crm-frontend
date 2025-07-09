import type { FieldMetadataItem, RecordGqlConnection } from '@/types/graphql';
import { RelationType } from '@/generated/graphql';
import { assertUnreachable } from '../is-object-record-connection';

export const isObjectRecordConnection = (
  relation: NonNullable<FieldMetadataItem['relation']>,
  value?: any,
): value is RecordGqlConnection => {
  console.warn('value', value);
  switch (relation.type) {
    case RelationType.ONE_TO_MANY: {
      return true;
    }
    case RelationType.MANY_TO_ONE:
      return false;
    default: {
      return assertUnreachable(relation.type);
    }
  }
};
