import type { FieldMetadataItem } from '@/types/graphql';
import { CurrencyCode } from '@/types/record-fields/CurrencyCode';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';

// eslint-disable-next-line react-hooks-extra/no-unnecessary-use-prefix
export const useCurrencySettingsFormInitialValues = ({
  fieldMetadataItem,
}: {
  fieldMetadataItem?: Pick<FieldMetadataItem, 'defaultValue'>;
}) => {
  const initialAmountMicrosValue
    = (fieldMetadataItem?.defaultValue?.amountMicros as number | null) ?? null;
  const initialCurrencyCodeValue
    = fieldMetadataItem?.defaultValue?.currencyCode
      ?? applySimpleQuotesToString(CurrencyCode.VND);
  const initialDefaultValue = {
    amountMicros: initialAmountMicrosValue,
    currencyCode: initialCurrencyCodeValue,
  };

  return {
    initialAmountMicrosValue,
    initialCurrencyCodeValue,
    initialDefaultValue,
    // resetDefaultValueField,
  };
};
