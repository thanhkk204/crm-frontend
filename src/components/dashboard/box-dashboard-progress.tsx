import type { FC } from 'react';
import type { IncrementDecrementBoxProps } from './increment-decrement-box';
import { numberMoneyVND } from '@/utils/functions';
import { Progress } from '../shadcn-ui/progress';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';
import TrendingBox from './trending-box';

export type BoxDashboardProgressProps = {
  title?: string;
  valueProgress?: number;
  money?: number;
  titleSub?: string;
  ratio?: number;
  incrementDecrementConfig?: IncrementDecrementBoxProps;
  isUpTreding?: boolean;
};

const BoxDashboardProgress: FC<BoxDashboardProgressProps> = ({
  title,
  valueProgress = 0,
  money,
  titleSub,
  ratio,
  incrementDecrementConfig,
  isUpTreding,
}) => {
  return (
    <PaperItem>
      <div className="flex gap-1 justify-between items-center">
        <h3 className="font-medium line-clamp-2">{title}</h3>
        <IncrementDecrementBox {...incrementDecrementConfig} />
      </div>

      <div className="mt-4">
        <Progress className="h-3" value={valueProgress} />
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-medium">
          {numberMoneyVND(money ?? 0)}
        </span>
        <TrendingBox isUp={isUpTreding} title={titleSub} value={ratio} />
      </div>
    </PaperItem>
  );
};

export default BoxDashboardProgress;
