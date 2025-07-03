import { RelationType } from '@/generated/graphql';

export const isFieldRelationManyToOne = (
  type: keyof typeof RelationType,
) =>
  type === RelationType.MANY_TO_ONE;
