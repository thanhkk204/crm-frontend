import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldBooleanMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldBoolean = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldBooleanMetadata> =>
  field.type === FieldMetadataType.BOOLEAN;
