import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type { FieldMetadata, FieldRelationMetadata } from '@/types/record-fields/FieldMetadata';
import { RelationDefinitionType } from '@/generated/graphql';
import { isFieldRelation } from './is-field-relation';

export const isFieldRelationFromManyObjects = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type' | 'metadata'>,
): field is FieldDefinition<FieldRelationMetadata> =>
  isFieldRelation(field)
  && 'relationType' in (field.metadata ?? {})
  && (field.metadata as FieldRelationMetadata).relationType === RelationDefinitionType.ONE_TO_MANY;
