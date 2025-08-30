import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldMetadata,
  FieldRichTextMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldRichText = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldRichTextMetadata> =>
  field.type === FieldMetadataType.RICH_TEXT;
