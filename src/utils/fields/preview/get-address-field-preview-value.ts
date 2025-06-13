import type { FieldAddressValue } from '@/types/fieldDataTypes';
import type { FieldMetadataItem } from '@/types/graphql';
import { FieldMetadataType } from '@/generated/graphql';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { getSettingsFieldTypeConfig } from './get-settings-field-type-config';

export const getAddressFieldPreviewValue = ({
  fieldMetadataItem,
}: {
  fieldMetadataItem: Pick<
    FieldMetadataItem,
    'defaultValue' | 'options' | 'type'
  >;
}): FieldAddressValue | null => {
  if (fieldMetadataItem.type !== FieldMetadataType.ADDRESS) {
    return null;
  }

  const addressFieldTypeConfig = getSettingsFieldTypeConfig(
    FieldMetadataType.ADDRESS,
  );

  const placeholderDefaultValue = addressFieldTypeConfig.exampleValue;

  const addressCountry
    = fieldMetadataItem.defaultValue?.addressCountry
      && fieldMetadataItem.defaultValue.addressCountry !== ''
      ? stripSimpleQuotesFromString(
          fieldMetadataItem.defaultValue?.addressCountry,
        )
      : null;
  return {
    ...placeholderDefaultValue,
    addressCountry,
  };
};
