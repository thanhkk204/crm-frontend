import type { FC } from 'react';
import type { MetricCardProps } from './metric-card';
import { cn } from '@/utils/cn';
import { iconWapperVariants } from './icon-wapper';

type ProgressBarProps = Pick<MetricCardProps, 'color'> & {
  value?: number;
};

const ProgressBar: FC<ProgressBarProps> = ({ color, value }) => {
  return (
    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden cursor-pointer">
      <div className={cn('h-full rounded-full transition-all duration-300', iconWapperVariants({ color }))} style={{ width: `${value}%` }}></div>
    </div>
  );
};

export default ProgressBar;
