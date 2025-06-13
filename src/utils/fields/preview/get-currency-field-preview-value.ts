import type { FieldCurrencyValue } from '@/types/fieldDataTypes';
import type { FieldMetadataItem } from '@/types/graphql';
import type { CurrencyCode } from '@/types/record-fields/CurrencyCode';
import { FieldMetadataType } from '@/generated/graphql';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { currencyFieldDefaultValueSchema } from '@/validations/currency-field-default-value-schema';
import { getSettingsFieldTypeConfig } from './get-settings-field-type-config';

export const getCurrencyFieldPreviewValue = ({
  fieldMetadataItem,
}: {
  fieldMetadataItem: Pick<
    FieldMetadataItem,
    'defaultValue' | 'options' | 'type'
  >;
}): FieldCurrencyValue | null => {
  if (fieldMetadataItem.type !== FieldMetadataType.CURRENCY) {
    return null;
  }

  const currencyFieldTypeConfig = getSettingsFieldTypeConfig(
    FieldMetadataType.CURRENCY,
  );

  const placeholderDefaultValue = currencyFieldTypeConfig.exampleValue;

  return currencyFieldDefaultValueSchema
    .transform(value => ({
      amountMicros: value.amountMicros || placeholderDefaultValue.amountMicros,
      currencyCode: stripSimpleQuotesFromString(
        value.currencyCode,
      ) as CurrencyCode,
    }))
    .catch(placeholderDefaultValue)
    .parse(fieldMetadataItem.defaultValue);
};
