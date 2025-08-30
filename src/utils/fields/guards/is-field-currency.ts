import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type {
  FieldCurrencyMetadata,
  FieldMetadata,
} from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';

export const isFieldCurrency = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldCurrencyMetadata> =>
  field.type === FieldMetadataType.CURRENCY;
