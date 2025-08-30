'use client';
import { useGetCustomerAnalyticQuery } from '@/generated/graphql';
import { BarChart3, DollarSign, Users } from 'lucide-react';
import {
  AnalyticsCard,
  DistributionCard,
  ErrorState,
  LoadingState,
  OverviewCard,
} from './components';
import {
  formatCurrency,
  getIconComponent,
  getStatusConfig,
} from './utils/customer-analysis-utils';

export const CustomerAnalysisTab = () => {
  const { data, loading, error } = useGetCustomerAnalyticQuery();
  const analytic = data?.getCustomerAnalytic;

  if (loading) {
    return <LoadingState />;
  }

  if (error || !analytic) {
    return <ErrorState />;
  }

  // Overview Cards
  const overview = analytic.overview;
  // Status Distribution
  const statusDistributions = analytic.statusDistributions;
  // Tiers Distribution
  const tiersDistributions = analytic.tiersDistributions;
  // Industry
  const professionAnalytics = analytic.professionAnalytics;
  // Region
  const regionAnalytics = analytic.regionAnalytics;

  return (
    <div className="space-y-6">
      {/* Overview Cards - 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <OverviewCard
          title="Tổng khách hàng"
          value={overview.customers.total}
          percentageChange={overview.customers.percentageChange}
          icon={<Users className="w-8 h-8 text-blue-600" />}
        />
        <OverviewCard
          title="Tổng doanh thu"
          value={formatCurrency(overview.totalOrderValue.total)}
          percentageChange={overview.totalOrderValue.percentageChange}
          icon={<DollarSign className="w-8 h-8 text-green-600" />}
          valueColor="text-green-600"
          suffix="VNĐ"
        />
        <OverviewCard
          title="Doanh thu trung bình/KH"
          value={formatCurrency(overview.averageOrderValue.total)}
          percentageChange={overview.averageOrderValue.percentageChange}
          icon={<BarChart3 className="w-8 h-8 text-blue-600" />}
          valueColor="text-blue-600"
          suffix="VNĐ"
        />
      </div>

      {/* Status Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DistributionCard
          title="Phân bố theo trạng thái"
          items={statusDistributions.map(({ status, count, percentage }) => {
            const config = getStatusConfig(status);
            return {
              key: status,
              label: config.label,
              count,
              percentage: percentage.toString(),
              icon: config.icon,
              textColor: config.textColor,
            };
          })}
        />
        <DistributionCard
          title="Phân bố theo loại khách hàng"
          items={tiersDistributions.map(
            ({ name, displayName, color, icon, count, percentage }) => {
              const IconComp = getIconComponent(icon);
              return {
                key: name,
                label: displayName,
                count,
                percentage: percentage.toString(),
                icon: IconComp ? <IconComp className="w-4 h-4" /> : null,
                textColor: color ? `text-[${color}]` : '',
              };
            },
          )}
        />
      </div>

      {/* ...bỏ Performance Metrics... */}

      {/* Industry & Geographic Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnalyticsCard
          title="Phân tích theo ngành nghề"
          items={professionAnalytics.map(
            ({ profession, totalCustomer, averageRevenue, percentage }) => ({
              name: profession,
              totalCustomer,
              averageRevenue,
              percentage: percentage.toString(),
            }),
          )}
        />
        <AnalyticsCard
          title="Phân tích theo khu vực"
          items={regionAnalytics.map(
            ({ province, totalCustomer, averageRevenue, percentage }) => ({
              name: province,
              totalCustomer,
              averageRevenue,
              percentage: percentage.toString(),
            }),
          )}
          showIcon={true}
        />
      </div>

      {/* ...bỏ Communication Preferences... */}

      {/* ...bỏ Remarketing Insights... */}
    </div>
  );
};
