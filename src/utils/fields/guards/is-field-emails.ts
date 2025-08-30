import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldEmailsMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldEmails = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldEmailsMetadata> =>
  field.type === FieldMetadataType.EMAILS;
