import type { FC, ReactNode } from 'react';
import { numberMoneyVND } from '@/utils/functions';
import { Progress } from '../shadcn-ui/progress';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';
import TrendingBox from './trending-box';

type BoxDashboardProgressProps = {
  title?: string;
  valueIncrementDecrement?: ReactNode;
  valueProgress?: number;
  money?: number;
  titleSub?: string;
};

const BoxDashboardProgress: FC<BoxDashboardProgressProps> = ({ title, valueIncrementDecrement, valueProgress = 0, money, titleSub }) => {
  return (
    <PaperItem>
      <div className="flex gap-1 justify-between items-center">
        <h3 className="font-medium">{title}</h3>
        <IncrementDecrementBox content={valueIncrementDecrement} isUp />
      </div>

      <div className="mt-4">
        <Progress className="h-3" value={valueProgress} />
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-medium">{numberMoneyVND(money ?? 0)}</span>
        <TrendingBox isUp title={titleSub} value="0%" />
      </div>
    </PaperItem>
  );
};

export default BoxDashboardProgress;
