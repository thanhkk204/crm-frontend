import { MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/customer-analysis-utils';

type AnalyticsItem = {
  name: string;
  totalCustomer: number;
  averageRevenue: number;
  percentage: string;
};

type AnalyticsCardProps = {
  title: string;
  items: AnalyticsItem[];
  showIcon?: boolean;
  maxItems?: number;
};

export const AnalyticsCard = ({
  title,
  items,
  showIcon = false,
  maxItems = 6,
}: AnalyticsCardProps) => {
  const displayItems = items.slice(0, maxItems);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {displayItems.map(item => (
          <div key={item.name} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {showIcon && <MapPin className="w-4 h-4 text-gray-400" />}
                <span className="text-sm font-medium text-gray-900">
                  {item.name}
                </span>
              </div>
              <span className="text-sm text-gray-600">
                {item.totalCustomer}
                {' '}
                KH (
                {item.percentage}
                %)
              </span>
            </div>
            <div
              className={`text-xs text-gray-500 mt-1 ${showIcon ? 'ml-6' : ''}`}
            >
              Doanh thu TB:
              {' '}
              {formatCurrency(item.averageRevenue)}
              {' '}
              VNĐ
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
