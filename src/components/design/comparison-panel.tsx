import type { FC } from 'react';
import TrendingBox from '../dashboard/trending-box';

type ComparisonPanelProps = {
  title?: string;
  change?: number;
  current?: string;
  previous?: string;
  trend: 'up' | 'down';
};

const ComparisonPanel: FC<ComparisonPanelProps> = ({
  title,
  change,
  current,
  previous,
  trend,
}) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">{title}</span>
        <TrendingBox isUp={trend === 'up'} isReset value={change} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-gray-900">{current}</span>
        <span className="text-sm text-gray-500">{previous}</span>
      </div>
    </div>
  );
};

export default ComparisonPanel;
