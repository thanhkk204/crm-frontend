import type { FC, ReactNode } from 'react';
import { User } from 'lucide-react';
import { PaperIconWapper } from '../ui/paper';

type BoxDashboardLeadProps = {
  title?: string;
  value?: ReactNode;
};

const BoxDashboardLead: FC<BoxDashboardLeadProps> = ({ title, value }) => {
  return (
    <div className="flex gap-3 items-center">
      <PaperIconWapper><User color="#DF8637" size={24} /></PaperIconWapper>
      <div>
        <h4 className="text-base text-gray-400">{title}</h4>
        <span className="font-medium">{value}</span>
      </div>
    </div>
  );
};

export default BoxDashboardLead;
