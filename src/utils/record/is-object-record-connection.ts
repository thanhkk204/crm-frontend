import type { FieldMetadataItem, RecordGqlConnection } from '@/types/graphql';
import { RelationDefinitionType } from '@/generated/graphql';
import { assertUnreachable } from '../is-object-record-connection';

export const isObjectRecordConnection = (
  relationDefinition: NonNullable<FieldMetadataItem['relationDefinition']>,
  value: unknown,
): value is RecordGqlConnection => {
  switch (relationDefinition.direction) {
    case RelationDefinitionType.MANY_TO_MANY:
    case RelationDefinitionType.ONE_TO_MANY: {
      return true;
    }
    case RelationDefinitionType.MANY_TO_ONE:
    case RelationDefinitionType.ONE_TO_ONE: {
      return false;
    }
    default: {
      return assertUnreachable(relationDefinition.direction as never);
    }
  }
};
