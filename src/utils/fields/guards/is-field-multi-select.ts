import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldMetadata,
  FieldMultiSelectMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldMultiSelect = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldMultiSelectMetadata> =>
  field.type === FieldMetadataType.MULTI_SELECT;
