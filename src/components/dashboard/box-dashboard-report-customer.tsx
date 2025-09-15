import type { FC, ReactNode } from 'react';
import { numberMoneyVND } from '@/utils/functions';
import { User } from 'lucide-react';
import { PaperIconWapper, PaperItem } from '../ui/paper';
import TrendingBox from './trending-box';

type BoxDashboardReportCustomerProps = {
  title?: string;
  value?: ReactNode;
};

const BoxDashboardReportCustomer: FC<BoxDashboardReportCustomerProps> = () => {
  return (
    <div className="flex items-center gap-5">
      <PaperIconWapper className="size-16">
        <User color="#EA9E78" size={33} />
      </PaperIconWapper>

      <PaperItem className="flex-1 flex flex-col items-end rounded-2xl">
        <div className="flex items-center justify-between gap-3 w-full">
          <h3 className="text-xl font-medium text-[#EA9E78]">NEW</h3>
          <span className="text-xl font-medium">
            {numberMoneyVND(100000000)}
          </span>
        </div>
        <TrendingBox title="So với Tháng trước" value="0" isUp isReset />
      </PaperItem>
    </div>
  );
};

export default BoxDashboardReportCustomer;
