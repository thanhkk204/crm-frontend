import type { FC, ReactNode } from 'react';
import type { IconWapperProps } from './icon-wapper';
import { cn } from '@/utils/cn';
import TrendingBox from '../dashboard/trending-box';
import Tooltip from '../ui/tooltip';
import ProgressBar from './progress-bar';
import TextWithIcon from './text-with-icon';

export type MetricCardProps = {
  revenue?: string;
  kpi?: string;
  title?: string;
  childrenWrapper?: ReactNode;
  lastMonth?: number;
  percentageChange?: number;
} & Pick<IconWapperProps, 'icon' | 'color'>;

// Use the type of 'color' property directly as the key type
const formColor: Record<
  Exclude<IconWapperProps['color'], undefined>,
  string
> = {
  blue: 'from-blue-50',
  green: 'from-green-50',
  orange: 'from-orange-50',
  purple: 'from-purple-50',
  gray: 'from-gray-50',
  yellow: 'from-yellow-50',
  cyan: 'from-cyan-50',
  red: 'from-red-50',
  teal: 'from-teal-50',
};

const MetricCard: FC<MetricCardProps> = ({ childrenWrapper, icon, kpi = 0, revenue = 0, title, color, lastMonth, percentageChange }) => {
  // const newRevenue = numberMoneyVND(revenue);
  // const newLastMonth = numberMoneyVND(lastMonth ?? 0);
  const currentForm = color ? formColor?.[color] : undefined;
  return (
    <div
      className={cn(
        'bg-gradient-to-br to-white p-4 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform border flex flex-col gap-1',
        currentForm,
      )}
    >
      <TextWithIcon
        color={color}
        icon={icon}
        rounded="lg"
        iconProps={{ size: 20 }}
        title={title}
        childrenWrapper={childrenWrapper}
      />
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-[#151D48] text-[24px] font-semibold">
            {revenue}
          </h2>
          <div className="group relative">
            <Tooltip
              delayDuration={0}
              content={(
                <div className="text-xs rounded whitespace-nowrap">
                  <div className="mb-1">So với tháng trước:</div>
                  <div className="flex items-center gap-2">
                    <span>Tháng này:</span>
                    <span className="font-medium">{revenue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Tháng trước:</span>
                    <span className="font-medium">{lastMonth}</span>
                  </div>
                </div>
              )}
            >
              <div className="flex items-center text-sm font-medium">
                <TrendingBox value={percentageChange ?? 0} isReset isUp={(percentageChange ?? 0) >= 0} />
                <span className="text-gray-400 mx-1">|</span>
                <span className="text-gray-500 text-xs">{lastMonth}</span>
              </div>
            </Tooltip>
          </div>
        </div>
        <div className="relative">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-500 font-medium">KPI</span>
            <span className="text-gray-900 font-semibold">{kpi}</span>
          </div>
          <ProgressBar color={color} value={kpi} />
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
