import type { FieldMetadataItem } from '@/types/graphql';
import { v4 } from 'uuid';
import { generateEmptyFieldValue } from '../generate-default-field-value';
import { isFieldValueEmpty } from '../record/is-field-value-empty';
import { stripSimpleQuotesFromString } from '../string/stripSimpleQuotesFromString';

type GenerateEmptyFieldValueArgs = {
  fieldMetadataItem: Pick<FieldMetadataItem, 'defaultValue' | 'type'>;
};
export const generateDefaultFieldValue = ({
  fieldMetadataItem,
}: GenerateEmptyFieldValueArgs) => {
  const defaultValue = isFieldValueEmpty({
    fieldValue: fieldMetadataItem.defaultValue,
    fieldDefinition: fieldMetadataItem,
  })
    ? generateEmptyFieldValue({
        fieldMetadataItem,
      })
    : stripSimpleQuotesFromString(fieldMetadataItem.defaultValue);

  switch (defaultValue) {
    case 'uuid':
      return v4();
    case 'now':
      return new Date().toISOString();
    default:
      return defaultValue;
  }
};
