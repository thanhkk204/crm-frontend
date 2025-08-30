import type { FC, ReactNode } from 'react';
import { numberMoneyVND } from '@/utils/functions';
import { PaperItem } from '../ui/paper';
import TrendingBox from './trending-box';

type BoxDashboardProgressCareProps = {
  title?: string;
  value?: ReactNode;
};

const BoxDashboardProgressCare: FC<BoxDashboardProgressCareProps> = ({
  title,
}) => {
  return (
    <PaperItem className="space-y-2 flex justify-between gap-5">
      <div>
        <h3 className="font-medium">{title}</h3>
        <span className="text-xl font-medium block">
          {numberMoneyVND(1000000)}
        </span>
        <TrendingBox isReset value="0" title="So với tuần trước" isUp />
      </div>

      <div className="flex-1 flex items-end justify-end">
        <div className="h-[1px] w-4/5 bg-green-500 min-w-20"></div>
      </div>
    </PaperItem>
  );
};

export default BoxDashboardProgressCare;
