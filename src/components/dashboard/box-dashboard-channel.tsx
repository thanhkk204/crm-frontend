import type { FC, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type BoxDashboardChannelProps = {
  startContent?: ReactNode;
};

const BoxDashboardChannel: FC<BoxDashboardChannelProps> = ({
  startContent,
}) => {
  return (
    <div className="relative flex items-center gap-2">
      {startContent && (
        <div className="flex items-center justify-center">{startContent}</div>
      )}
      <div className="flex gap-1 justify-between items-center">
        <div className="flex items-center gap-1 text-[#233F80] font-medium">
          <span>130 khách</span>
          <span className="inline-flex items-end justify-center mx-1">__</span>
          <span>25 đơn</span>
          <span className="inline-flex items-end justify-center mx-1">__</span>
          <span>18.6% chốt</span>
        </div>
        <ArrowUpRight size={18} />
      </div>
    </div>
  );
};

export default BoxDashboardChannel;
