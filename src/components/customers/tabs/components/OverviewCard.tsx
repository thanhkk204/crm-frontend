import { TrendingUp } from 'lucide-react';

type OverviewCardProps = {
  title: string;
  value: string | number;
  percentageChange: number;
  icon: React.ReactNode;
  valueColor?: string;
  suffix?: string;
};

export const OverviewCard = ({
  title,
  value,
  percentageChange,
  icon,
  valueColor = 'text-gray-900',
  suffix = '',
}: OverviewCardProps) => {
  const isPositive = percentageChange > 0;
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';
  const changePrefix = isPositive ? '+' : '';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${valueColor}`}>
            {value}
            {suffix && <span className="text-sm ml-1">{suffix}</span>}
          </p>
          <div className="flex items-center mt-1 text-xs">
            <TrendingUp
              className={`w-3 h-3 mr-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}
            />
            <span className={changeColor}>
              {changePrefix}
              {percentageChange}
              % so với tháng trước
            </span>
          </div>
        </div>
        {icon}
      </div>
    </div>
  );
};
