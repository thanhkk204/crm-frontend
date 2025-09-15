import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { CurrencyDisplay } from '../display/currency-display';

export const CurrencyFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  return <CurrencyDisplay currencyValue={defaultValue} />;
};
