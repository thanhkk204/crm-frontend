'use client';
import { useRevenueChart } from './hooks/useRevenueChart';
import { RevenueChartUI } from './RevenueChartUI';

const RevenueChart = () => {
  const { chartData, summaryData, loading } = useRevenueChart();

  return (
    <RevenueChartUI
      chartData={chartData}
      summaryData={summaryData}
      loading={loading}
    />
  );
};

export default RevenueChart;
