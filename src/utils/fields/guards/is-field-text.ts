import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldMetadata,
  FieldTextMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldText = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldTextMetadata> =>
  field.type === FieldMetadataType.TEXT;
