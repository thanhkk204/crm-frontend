import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { CurrencyDisplay } from '../display/currency-display';

export const CurrencyFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  return <CurrencyDisplay currencyValue={defaultValue} />;
};
