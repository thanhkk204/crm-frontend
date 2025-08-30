import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldFullNameMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldFullName = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldFullNameMetadata> =>
  field.type === FieldMetadataType.FULL_NAME;
