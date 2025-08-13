'use client';
import { useRevenueChart } from './hooks/useRevenueChart';
import { RevenueChartUI } from './RevenueChartUI';

const RevenueChart = () => {
  const {
    activeFilter,
    customDateRangeLabel,
    isDialogOpen,
    setIsDialogOpen,
    chartData,
    summaryData,
    loading,
    selectPeriod,
    selectCustomDate,
    isCustomDateRange,
  } = useRevenueChart();

  return (
    <RevenueChartUI
      activeFilter={activeFilter}
      customDateRangeLabel={customDateRangeLabel}
      isDialogOpen={isDialogOpen}
      setIsDialogOpen={setIsDialogOpen}
      chartData={chartData}
      summaryData={summaryData}
      loading={loading}
      selectPeriod={selectPeriod}
      selectCustomDate={selectCustomDate}
      isCustomDateRange={isCustomDateRange}
    />
  );
};

export default RevenueChart;
