import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { formatNumber } from '@/utils/fields/number';
import { isDefined } from '@/utils/isDefined';
import { NumberDisplay } from '../display/number-display';

export const NumberFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const decimals = fieldDefinition?.metadata?.settings?.decimals;
  const type = fieldDefinition?.metadata?.settings?.type;
  const fieldValue = fieldDefinition?.defaultValue;

  if (!isDefined(fieldValue)) {
    return <NumberDisplay value={null} decimals={decimals} />;
  }
  const value
    = type === 'percentage'
      ? `${formatNumber(Number(fieldValue) * 100, decimals)}%`
      : formatNumber(Number(fieldValue), decimals);

  return <NumberDisplay value={value} decimals={decimals} />;
};
