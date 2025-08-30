import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldActorMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldActor = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldActorMetadata> =>
  field.type === FieldMetadataType.ACTOR;
