import type { FC, ReactNode } from 'react';
import type { IconWapperProps } from './icon-wapper';
import { cn } from '@/utils/cn';
import { numberMoneyVND } from '@/utils/functions';
import TrendingBox from '../dashboard/trending-box';
import Tooltip from '../ui/tooltip';
import IconWapper from './icon-wapper';
import ProgressBar from './progress-bar';
import TextTitle from './text-title';

export type MetricCardProps = {
  revenue?: number;
  kpi?: number;
  title?: string;
  childrenWrapper?: ReactNode;
  lastMonth?: number;
} & Pick<IconWapperProps, 'icon' | 'color'>;

// Use the type of 'color' property directly as the key type
const formColor: Record<Exclude<IconWapperProps['color'], undefined>, string> = {
  blue: 'from-blue-50',
  green: 'from-green-50',
  orange: 'from-orange-50',
  purple: 'from-purple-50',
};

const MetricCard: FC<MetricCardProps> = ({ childrenWrapper, icon, kpi = 0, revenue = 0, title, color, lastMonth }) => {
  const newRevenue = numberMoneyVND(revenue);
  const newLastMonth = numberMoneyVND(lastMonth ?? 0);
  const currentForm = color ? formColor?.[color] : undefined;
  return (
    <div className={cn('bg-gradient-to-br to-white p-4 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform border', currentForm)}>
      <div className="flex items-center space-x-2 mb-3">
        <IconWapper color={color} icon={icon} rounded="lg" iconProps={{ size: 20 }}>
          {childrenWrapper}
        </IconWapper>
        <TextTitle className="font-medium text-sm" headingLevel="h3">{title}</TextTitle>
      </div>
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-[#151D48] text-[24px] font-semibold">{newRevenue}</h2>
          <div className="group relative">
            <Tooltip
              delayDuration={0}
              content={(
                <div className="text-xs rounded whitespace-nowrap">
                  <div className="mb-1">So với tháng trước:</div>
                  <div className="flex items-center gap-2">
                    <span>Tháng này:</span>
                    <span className="font-medium">{newRevenue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Tháng trước:</span>
                    <span className="font-medium">{newLastMonth}</span>
                  </div>
                </div>
              )}
            >
              <div className="flex items-center text-sm font-medium">
                <TrendingBox value={12.0} isReset />
                <span className="text-gray-400 mx-1">|</span>
                <span className="text-gray-500 text-xs">{newLastMonth}</span>
              </div>
            </Tooltip>
          </div>
        </div>
        <div className="relative">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-500 font-medium">KPI</span>
            <span className="text-gray-900 font-semibold">
              {kpi}
              %
            </span>
          </div>
          <ProgressBar color={color} value={kpi} />
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
