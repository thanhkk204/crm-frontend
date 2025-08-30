import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldDateMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';

export const isFieldDate = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldDateMetadata> => field.type === 'DATE';
