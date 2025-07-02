import { RelationType } from '@/generated/graphql';

export const isFieldRelationOneToMany = (
  type: keyof typeof RelationType,
) =>
  type === RelationType.ONE_TO_MANY;
