import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldMetadata,
  FieldTsVectorMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldTsVector = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldTsVectorMetadata> =>
  field.type === FieldMetadataType.TS_VECTOR;
