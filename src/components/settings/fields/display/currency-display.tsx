import type { FieldCurrencyValue } from '@/types/fieldDataTypes';
import { SETTINGS_FIELD_CURRENCY_CODES } from '@/constants/settings-field-currency-codes';
import { formatAmount } from '@/utils/fields/format-amount';
import { isDefined } from '@/utils/isDefined';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { EllipsisDisplay } from './ellipsis-display';

type CurrencyDisplayProps = {
  currencyValue: FieldCurrencyValue | null | undefined;
};

export const CurrencyDisplay = ({ currencyValue }: CurrencyDisplayProps) => {
  const shouldDisplayCurrency = isDefined(currencyValue?.currencyCode);

  const CurrencyIcon = isDefined(currencyValue?.currencyCode)
    ? SETTINGS_FIELD_CURRENCY_CODES[
      currencyValue?.currencyCode as keyof typeof SETTINGS_FIELD_CURRENCY_CODES
    ]?.Icon
    : null;

  const amountToDisplay = isUndefinedOrNull(currencyValue?.amountMicros)
    ? null
    : currencyValue?.amountMicros / 1000000;

  if (!shouldDisplayCurrency) {
    return <EllipsisDisplay>{0}</EllipsisDisplay>;
  }

  return (
    <EllipsisDisplay>
      {isDefined(CurrencyIcon) && amountToDisplay !== null && (
        <>
          <CurrencyIcon size={16} />
          {' '}
        </>
      )}
      {amountToDisplay !== null ? formatAmount(amountToDisplay) : ''}
    </EllipsisDisplay>
  );
};
