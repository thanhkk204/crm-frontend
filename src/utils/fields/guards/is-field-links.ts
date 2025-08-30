import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldLinksMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldLinks = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldLinksMetadata> =>
  field.type === FieldMetadataType.LINKS;
