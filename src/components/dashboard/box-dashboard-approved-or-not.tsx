import { numberMoneyVND } from '@/utils/functions';
import { UsersRound } from 'lucide-react';
import { PaperItem } from '../ui/paper';
import IncrementDecrementBox from './increment-decrement-box';

const BoxDashboardApprovedOrNot = () => {
  return (
    <PaperItem className="shadow-dashboard2 p-5">
      <div className="flex gap-1 justify-between items-center">
        <div className="flex items-center justify-center gap-1 text-sm">
          <UsersRound size={18} />
          <h3 className="font-medium flex">
            Chi nhánh 1
          </h3>
        </div>
        <IncrementDecrementBox content={200} isUp />
      </div>

      <div className="text-3xl md:text-xl mt-2">
        <p className="text-base font-medium">
          Tổng:
          {' '}
          <span className="text-green-500">
            {numberMoneyVND(100000000)}
          </span>
        </p>

        <p className="text-base font-medium">
          Đã duyệt:
          {' '}
          <span className="text-red-500">
            {numberMoneyVND(100000000)}
          </span>
        </p>

        <p className="text-base font-medium">
          Chưa duyệt:
          {' '}
          <span>
            {numberMoneyVND(100000000)}
          </span>
        </p>
      </div>
    </PaperItem>
  );
};

export default BoxDashboardApprovedOrNot;
