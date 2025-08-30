import type { FC, HTMLAttributes } from 'react';
import type { MetricCardProps } from './metric-card';
import { cn } from '@/utils/cn';

type ProgressBarProps = Pick<MetricCardProps, 'color'> & {
  value?: string | number;
  disabled?: boolean;
} & Pick<HTMLAttributes<HTMLDivElement>, 'className'>;

const colorStyle: Record<
  Exclude<MetricCardProps['color'], undefined>,
  string
> = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  orange: 'bg-orange-500',
  purple: 'bg-purple-500',
  cyan: 'bg-cyan-500',
  gray: 'bg-gray-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-500',
  teal: 'bg-teal-500',
};

const ProgressBar: FC<ProgressBarProps> = ({
  color,
  value,
  disabled,
  className,
}) => {
  const style = color ? colorStyle[color] : '';
  return (
    <div
      className={cn(
        'h-2 w-full bg-gray-100 rounded-full overflow-hidden cursor-pointer',
        className,
      )}
    >
      <div
        className={cn(
          'h-full rounded-full transition-all duration-300',
          disabled && 'opacity-50',
          style,
        )}
        style={{ width: `${value}%` }}
      >
      </div>
    </div>
  );
};

export default ProgressBar;
