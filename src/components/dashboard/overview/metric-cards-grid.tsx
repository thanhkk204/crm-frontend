import type { MetricCardProps } from '@/components/design/metric-card';
import MetricCards from '@/components/design/metric-card';

type MetricCardsItemsItem = {
  lastMonth?: number;
  percentageChange?: number;
} & Pick<MetricCardProps, 'icon' | 'title' | 'revenue' | 'kpi' | 'color'>;

type MetricCardsGridProps = {
  metricCardsItems: MetricCardsItemsItem[];
};

const MetricCardsGrid = ({ metricCardsItems }: MetricCardsGridProps) => {
  return (
    <div className="grid grid-cols-4 gap-5">
      {metricCardsItems.map((item, index) => {
        const newIndex = `metric-card-${index}`;
        return (
          <MetricCards
            key={newIndex}
            icon={item.icon}
            title={item.title}
            revenue={item.revenue}
            kpi={item.kpi}
            color={item?.color}
            lastMonth={item?.lastMonth}
            percentageChange={item?.percentageChange}
          />
        );
      })}
    </div>
  );
};

export default MetricCardsGrid;
