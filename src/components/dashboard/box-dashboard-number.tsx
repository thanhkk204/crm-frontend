import type { FC } from 'react';
import type { BoxDashboardProgressProps } from './box-dashboard-progress';
import { numberMoneyVND } from '@/utils/functions';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';
import TrendingBox from './trending-box';

type BoxDashboardNumberProps = Omit<
  BoxDashboardProgressProps,
  'valueProgress'
> & {};

const BoxDashboardNumber: FC<BoxDashboardNumberProps> = ({
  title,
  incrementDecrementConfig,
  ratio,
  money,
  titleSub,
  isUpTreding,
}) => {
  return (
    <PaperItem className="space-y-2 bg-primary text-white">
      <div className="flex gap-1 justify-between items-center">
        <h3 className="font-medium">{title}</h3>
        <IncrementDecrementBox {...incrementDecrementConfig} />
      </div>
      <span className="text-2xl font-medium block">
        {numberMoneyVND(money ?? 0)}
        {' '}
        đ
      </span>
      <TrendingBox
        isBgNumber
        isUp={isUpTreding}
        title={titleSub}
        value={ratio}
      />
    </PaperItem>
  );
};

export default BoxDashboardNumber;
