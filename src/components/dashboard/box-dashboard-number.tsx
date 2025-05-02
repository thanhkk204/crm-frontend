import type { FC, ReactNode } from 'react';
import { numberMoneyVND } from '@/utils/functions';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';
import TrendingBox from './trending-box';

type BoxDashboardNumberProps = {
  title?: string;
  valueIncrementDecrement?: ReactNode;
  money?: number;
  titleSub?: string;
};

const BoxDashboardNumber: FC<BoxDashboardNumberProps> = ({ title, valueIncrementDecrement, money, titleSub }) => {
  return (
    <PaperItem className="space-y-2 bg-primary text-white">
      <div className="flex gap-1 justify-between items-center">
        <h3 className="font-medium">{title}</h3>
        <IncrementDecrementBox content={valueIncrementDecrement} isUp />
      </div>
      <span className="text-2xl font-medium block">{numberMoneyVND(money ?? 0)}</span>
      <TrendingBox isBgNumber isUp title={titleSub} value="0%" />
    </PaperItem>
  );
};

export default BoxDashboardNumber;
