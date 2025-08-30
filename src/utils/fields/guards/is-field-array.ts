import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldArrayMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldArray = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldArrayMetadata> =>
  field.type === FieldMetadataType.ARRAY;
