import type { FC, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type BoxDashboardChannelProps = {
  title?: string;
  value?: ReactNode;
};

const BoxDashboardChannel: FC<BoxDashboardChannelProps> = () => {
  return (
    <div className="flex flex-col gap-2 relative pl-8 pr-5 py-5">
      <h4 className="font-medium">Facebook</h4>
      <div className="flex items-end gap-1 text-[#233F80] font-medium">
        <span>130 khách</span>
        <span className="inline-flex items-end justify-center mx-1">__</span>
        <span>25 đơn</span>
        <span className="inline-flex items-end justify-center mx-1">__</span>
        <span>18.6% chốt</span>
      </div>

      <ArrowUpRight className="absolute right-1 bottom-2" />
    </div>
  );
};

export default BoxDashboardChannel;
