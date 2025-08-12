/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
import type { GetRevenueChartDataQuery } from '@/generated/graphql';
import { ChartPeriod, useGetRevenueChartDataLazyQuery } from '@/generated/graphql';
import { useEffect, useState } from 'react';

// Type definitions for chart data
export type ChartDataPoint = {
  label: string;
  date: string;
  revenue: number;
  target: number;
  formattedRevenue: string;
  formattedTarget: string;
};

export type RevenueChartSummaryData = NonNullable<GetRevenueChartDataQuery['getRevenueChartData']>;

export type RevenueChartFilterInput = {
  period: ChartPeriod;
  startDate?: string;
  endDate?: string;
};

export function useRevenueChart() {
  const [activeFilter, setActiveFilter] = useState<ChartPeriod>(ChartPeriod.THIS_MONTH);
  const [customDateRangeLabel, setCustomDateRangeLabel] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [summaryData, setSummaryData] = useState<RevenueChartSummaryData | null>(null);
  const [getRevenueChartData, { data, loading }] = useGetRevenueChartDataLazyQuery();

  // Gọi dữ liệu lần đầu
  useEffect(() => {
    getRevenueChartData({
      variables: { filter: { period: ChartPeriod.THIS_MONTH } } as any,
      fetchPolicy: 'network-only',
    });
  }, [getRevenueChartData]);

  // Cập nhật dữ liệu khi có kết quả
  useEffect(() => {
    if (data?.getRevenueChartData) {
      setChartData((data.getRevenueChartData.chartData || []) as ChartDataPoint[]);
      setSummaryData(data.getRevenueChartData);
    }
  }, [data]);

  // Đổi period
  function selectPeriod(period: ChartPeriod) {
    setActiveFilter(period);
    setCustomDateRangeLabel('');
    getRevenueChartData({
      variables: { filter: { period } } as any,
      fetchPolicy: 'network-only',
    });
  }

  // Chọn custom date
  function selectCustomDate(from: Date, to: Date) {
    setActiveFilter(ChartPeriod.CUSTOM);
    getRevenueChartData({
      variables: {
        filter: {
          period: ChartPeriod.CUSTOM,
          startDate: from.toISOString(),
          endDate: to.toISOString(),
        },
      } as any,
      fetchPolicy: 'network-only',
    });
    setCustomDateRangeLabel(`${from.toLocaleDateString()} - ${to.toLocaleDateString()}`);
  }

  return {
    activeFilter,
    customDateRangeLabel,
    isDialogOpen,
    setIsDialogOpen,
    chartData,
    summaryData,
    loading,
    selectPeriod,
    selectCustomDate,
  };
}
