import { formatNumber } from '@/utils/fields/number';
import { EllipsisDisplay } from './ellipsis-display';

type MoneyDisplayProps = {
  value: number | null;
};

export const MoneyDisplay = ({ value }: MoneyDisplayProps) => (
  <EllipsisDisplay>{value ? `$${formatNumber(value)}` : ''}</EllipsisDisplay>
);
