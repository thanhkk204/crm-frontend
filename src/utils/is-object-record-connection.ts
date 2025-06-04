import type { FieldMetadataItem } from '@/types/graphql';
import type { RecordGqlConnection } from '@/types/graphql/record/RecordGqlConnection';
import { RelationDefinitionType } from '@/generated/graphql';

export const assertUnreachable = (x: never, errorMessage?: string): never => {
  throw new Error(errorMessage ?? `Didn't expect to get here with value: ${String(x)}`);
};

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
