type DistributionItem = {
  key: string;
  label: string;
  count: number;
  percentage: string;
  icon?: React.ReactNode;
  textColor?: string;
};

type DistributionCardProps = {
  title: string;
  items: DistributionItem[];
};

export const DistributionCard = ({ title, items }: DistributionCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.key} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {item.icon}
              <span className="text-sm text-gray-700">{item.label}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900">
                {item.count}
              </span>
              <span
                className={`text-sm font-medium ${item.textColor || 'text-gray-600'}`}
              >
                (
                {item.percentage}
                %)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
