'use client';
import { CategoryCard } from '@/components/customers/category-card';
import { MetricCustomerCard } from '@/components/customers/metric-customer-card';
import { RemarketingCard } from '@/components/customers/remarketing-card';
import { ScoreCard } from '@/components/customers/score-card';
import { StatusCard } from '@/components/customers/status-customer-card';
import { Button } from '@/components/shadcn-ui/button';
import { useCustomerAnalyticsReal } from '@/hooks/customers/use-customer-analytics-real';
import { FaMapPin } from 'react-icons/fa6';

export const CustomerAnalysisTab = () => {
  const {
    metrics,
    statusData,
    typeData,
    scores,
    categories,
    remarketing,
    loading,
    error,
  } = useCustomerAnalyticsReal();

  if (loading) {
    return (
      <div className="mt-5 space-y-5">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Đang tải dữ liệu...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-5 space-y-5">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-red-600 mb-2">❌ Có lỗi xảy ra khi tải dữ liệu</div>
            <div className="text-gray-600 text-sm">Vui lòng thử lại sau</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-5">
      <Button variant="outline">Bộ lọc nâng cao</Button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((metric, index) => {
          const key = `metric-${index}`;
          return (
            <MetricCustomerCard
              key={key}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              changeType={metric.changeType}
              period={metric.period}
              icon={<metric.icon className="h-5 w-5" />}
              color={metric.color}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StatusCard
          title={statusData.title}
          items={statusData.items.map(item => ({
            ...item,
            icon: <item.icon className="h-4 w-4" />,
          }))}
        />
        <StatusCard
          title={typeData.title}
          items={typeData.items.map(item => ({
            ...item,
            icon: <item.icon className="h-4 w-4" />,
          }))}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scores.map((score, index) => {
          const key = `score-${index}`;
          return (
            <ScoreCard
              key={key}
              title={score.title}
              score={score.score}
              subtitle={score.subtitle}
              breakdown={score.breakdown}
              icon={<score.icon className="h-6 w-6" />}
              scoreColor={score.scoreColor}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category, index) => {
          const key = `category-${index}`;
          return (
            <CategoryCard
              key={key}
              title={category.title}
              items={category.items}
              icon={index === 1 ? <FaMapPin className="h-5 w-5 text-blue-500" /> : undefined}
            />
          );
        })}
      </div>

      {remarketing.map((remarketing, index) => {
        const key = `category-${index}`;
        return (
          <RemarketingCard
            key={key}
            title={remarketing.title}
            items={remarketing.items}
          />
        );
      })}
    </div>
  );
};
