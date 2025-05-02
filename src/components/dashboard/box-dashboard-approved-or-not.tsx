import type { FC, ReactNode } from 'react';
import { numberMoneyVND } from '@/utils/functions';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';

type BoxDashboardApprovedOrNotProps = {
  Icon?: ReactNode;
  branchTitle?: string;
  total?: number;
  approved?: number;
  notApprovedYet?: number;
};

const BoxDashboardApprovedOrNot: FC<BoxDashboardApprovedOrNotProps> = ({ Icon, branchTitle, approved = 0, notApprovedYet = 0, total = 0 }) => {
  return (
    <PaperItem className="shadow-dashboard2 p-5">
      <div className="flex gap-1 justify-between items-center">
        <div className="flex items-center justify-center gap-1 text-base">
          {Icon}
          {branchTitle && (
            <h3 className="font-medium flex">
              {branchTitle}
            </h3>
          )}

        </div>
        <IncrementDecrementBox content={200} isUp />
      </div>

      <div className="md:text-xl mt-1">
        <p className="text-base font-medium">
          Tổng:
          {' '}
          <span className="text-green-500">
            {numberMoneyVND(total)}
          </span>
        </p>

        <p className="text-base font-medium">
          Đã duyệt:
          {' '}
          <span className="text-red-500">
            {numberMoneyVND(approved)}
          </span>
        </p>

        <p className="text-base font-medium">
          Chưa duyệt:
          {' '}
          <span>
            {numberMoneyVND(notApprovedYet)}
          </span>
        </p>
      </div>
    </PaperItem>
  );
};

export default BoxDashboardApprovedOrNot;
