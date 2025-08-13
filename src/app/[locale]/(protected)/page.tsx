'use client';

import type { MetricCardProps } from '@/components/design/metric-card';
import AiInsights from '@/components/dashboard/overview/ai-insights';
import ConversionFunnel from '@/components/dashboard/overview/conversion-funnel';
import DashboardHeader from '@/components/dashboard/overview/dashboard-header';
import LeadSources from '@/components/dashboard/overview/lead-sources';
import MetricCardsGrid from '@/components/dashboard/overview/metric-cards-grid';
import PerformanceComparison from '@/components/dashboard/overview/performance-comparison';
import RevenueChart from '@/components/dashboard/overview/revenue-chart';
import TasksAndSchedule from '@/components/dashboard/overview/tasks-and-schedule';
import TopPerformersAndProducts from '@/components/dashboard/overview/top-performers-and-products';
import TitleWithDescription from '@/components/design/title-with-description';
import {
  TimePeriod,
  useGetDashboardMetricsLazyQuery,
  useGetTopPerformersWidgetsLazyQuery,
} from '@/generated/graphql';
import { useEffect, useState } from 'react';

type MetricCardsItemsItem = {
  lastMonth?: number;
} & Pick<MetricCardProps, 'icon' | 'title' | 'revenue' | 'kpi' | 'color'>;

const timePeriodOptions = [
  { value: TimePeriod.LAST_7_DAYS, label: '7 ngày qua' },
  { value: TimePeriod.THIS_MONTH, label: 'Tháng này' },
  { value: TimePeriod.LAST_MONTH, label: 'Tháng trước' },
  { value: TimePeriod.THIS_QUARTER, label: 'Quý này' },
  { value: TimePeriod.THIS_YEAR, label: 'Năm này' },
];

const scopeOptions = [{
  label: 'Toàn bộ',
  value: 'all',
}, {
  label: 'Theo phòng ban',
  value: 'department',
  subSelections: [
    {
      label: 'Tất cả phòng ban',
      value: 'all-departments',
    },
    {
      label: 'Phòng kinh doanh',
      value: 'sales',
    },
    {
      label: 'Phòng marketing',
      value: 'marketing',
    },
    { label: 'Phòng CSKH', value: 'support' },
    { label: 'Phòng kế toán', value: 'accounting' },
  ],
}, {
  label: 'Theo team',
  value: 'team',
  subSelections: [
    {
      label: 'Tất cả team',
      value: 'all-teams',
    },
    {
      label: 'Team Sales 1',
      value: 'team-sales-1',
    },
    {
      label: 'Team Sales 2',
      value: 'team-sales-2',
    },
    {
      label: 'Team Marketing Content',
      value: 'team-marketing-content',
    },
    {
      label: 'Team CSKH Online',
      value: 'team-support-online',
    },
    {
      label: 'Team CSKH Offline',
      value: 'team-support-offline',
    },
  ],
}, {
  label: 'Theo cá nhân',
  value: 'individual',
  subSelections: [
    {
      label: 'Tất cả nhân viên',
      value: 'all-employees',
    },
    {
      label: 'Nguyễn Văn A',
      value: 'nguyen-van-a',
    },
    {
      label: 'Nguyễn Văn B',
      value: 'nguyen-van-b',
    },
    {
      label: 'Nguyễn Thị C',
      value: 'nguyen-thi-c',
    },
    {
      label: 'Nguyễn Thị D',
      value: 'nguyen-thi-d',
    },
  ],
}];

export default function Dashboard() {
  const [showComparison, setShowComparison] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [period, setPeriod] = useState<TimePeriod>(TimePeriod.LAST_7_DAYS);
  const [scope, setScope] = useState<string>('all');
  const [subScope, setSubScope] = useState<string>('');

  // Reset subScope khi scope thay đổi
  const handleScopeChange = (newScope: string) => {
    setScope(newScope);
    // Tìm scope option mới để set subScope mặc định
    const newScopeOption = scopeOptions.find(option => option.value === newScope);
    if (newScopeOption?.subSelections && newScopeOption.subSelections.length > 0) {
      setSubScope(newScopeOption.subSelections[0]?.value || '');
    } else {
      setSubScope('');
    }
  };

  // Gọi API lấy dữ liệu dashboard
  const [getDashboardMetrics, { data, loading }] = useGetDashboardMetricsLazyQuery();
  const [getTopPerformers, { data: topPerformersData }] = useGetTopPerformersWidgetsLazyQuery();

  useEffect(() => {
    getDashboardMetrics({
      variables: {
        period,
      },
    });
    getTopPerformers({
      variables: {
        period,
      },
    });
  }, [period, getDashboardMetrics, getTopPerformers]);

  // Chuẩn bị dữ liệu cho các thẻ metric
  const metricCardsItems: MetricCardsItemsItem[] = [
    {
      title: 'Doanh thu',
      icon: 'IconTrendingUp',
      revenue: data?.getDashboardMetrics?.revenue?.formattedValue || '0',
      kpi: data?.getDashboardMetrics?.revenue?.formattedKpiAchievement || '0',
      color: 'blue',
      lastMonth: 20000,
    },
    {
      title: 'Số lượng leads',
      icon: 'IconUsers',
      revenue: String(data?.getDashboardMetrics?.leadCount?.currentValue || 0),
      kpi: data?.getDashboardMetrics?.leadCount?.formattedKpiAchievement || '0',
      color: 'purple',
      lastMonth: 20000,
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      icon: 'IconPercentage',
      revenue: data?.getDashboardMetrics?.conversionRate?.formattedValue || '0%',
      kpi: data?.getDashboardMetrics?.conversionRate?.formattedKpiAchievement || '0',
      color: 'orange',
      lastMonth: 20000,
    },
    {
      title: 'Số lượng công việc',
      icon: 'IconTarget',
      revenue: String(data?.getDashboardMetrics?.taskCount?.currentValue || 0),
      kpi: data?.getDashboardMetrics?.taskCount?.formattedKpiAchievement || '0',
      color: 'green',
      lastMonth: 20000,
    },
  ];

  // // Dữ liệu cho biểu đồ doanh thu (demo: chỉ lấy 1 điểm, bạn có thể custom thêm)
  // const revenueData = [
  //   {
  //     month: data?.getDashboardMetrics?.periodLabel || '',
  //     revenue: data?.getDashboardMetrics?.revenue?.formattedValue || 0,
  //     target: data?.getDashboardMetrics?.revenue?.formattedKpiAchievement || 0,
  //   },
  // ];

  // Hiển thị trạng thái loading/error/data
  if (loading) {
    return <div>Đang tải dữ liệu...</div>;
  }

  return (
    <TitleWithDescription
      title="Tổng quan"
      description="Theo dõi hiệu suất kinh doanh của bạn"
      className="w-full space-y-6"
    >
      <DashboardHeader
        timePeriodOptions={timePeriodOptions}
        scopeOptions={scopeOptions}
        scope={scope}
        period={period}
        onPeriodChange={setPeriod}
        onScopeChange={handleScopeChange}
        subScope={subScope}
        onSubScopeChange={setSubScope}
        showComparison={showComparison}
        onShowComparisonChange={setShowComparison}
        showAIInsights={showAIInsights}
        onShowAIInsightsChange={setShowAIInsights}
      />

      {showComparison && <PerformanceComparison />}

      {showAIInsights && <AiInsights />}

      <MetricCardsGrid metricCardsItems={metricCardsItems} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueChart />
        <TasksAndSchedule />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        <ConversionFunnel />
        <LeadSources />
      </div>

      <TopPerformersAndProducts topPerformersData={topPerformersData} />

    </TitleWithDescription>
  );
}
