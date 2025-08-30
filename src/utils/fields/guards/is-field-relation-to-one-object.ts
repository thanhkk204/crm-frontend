import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldMetadata,
  FieldRelationMetadata,
} from '@/types/record-fields/FieldMetadata';
import { RelationType } from '@/generated/graphql';
import { isFieldRelation } from './is-field-relation';

export const isFieldRelationToOneObject = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type' | 'metadata'>,
): field is FieldDefinition<FieldRelationMetadata> =>
  isFieldRelation(field)
  && 'relationType' in field.metadata
  && field.metadata.relationType === RelationType.MANY_TO_ONE;
