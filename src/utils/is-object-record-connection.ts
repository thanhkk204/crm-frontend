import type { FieldMetadataItem } from '@/types/graphql';
import { RelationType } from '@/generated/graphql';

export const assertUnreachable = (x: never, errorMessage?: string): never => {
  throw new Error(
    errorMessage ?? `Didn't expect to get here with value: ${String(x)}`,
  );
};

export const isObjectRecordConnection = (
  relation: NonNullable<FieldMetadataItem['relation']>,
) => {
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
