/* eslint-disable style/indent */
import type { ChartPeriod } from '@/generated/graphql';
import { useDashboardChartQuery } from '@/generated/graphql';

// Type definitions for chart data
export type ChartDataPoint = {
  date: string;
  revenue: number;
};

export type RevenueChartSummaryData = {
  thisMonthRevenue: number;
  lastMonthRevenue: number;
  thisMonthKpiTarget: number;
  avgGrowthPct: number;
  kpiProgress: number;
  revenueGrowthPct: number;
};

export type RevenueChartFilterInput = {
  period: ChartPeriod;
  startDate?: string;
  endDate?: string;
};

export function useRevenueChart() {
  // Gọi query chart (không truyền biến lọc, backend trả mặc định)
  const { data, loading } = useDashboardChartQuery();

  // Map dữ liệu chart
  const chartData: ChartDataPoint[]
    = data?.chartDaily?.columns?.date?.map((date, idx) => ({
      date,
      revenue: data.chartDaily.columns.revenue[idx] ?? 0,
    })) || [];

  // Map dữ liệu tổng quan
  const summaryData: RevenueChartSummaryData | null = data?.chartDaily?.cards
    ? {
      thisMonthRevenue: data.chartDaily.cards.todayRevenue,
      lastMonthRevenue: data.chartDaily.cards.yesterdayRevenue,
      thisMonthKpiTarget: data.chartDaily.cards.dayKpiTarget,
      avgGrowthPct: data.chartDaily.cards.revenueGrowthPct,
      kpiProgress: data.chartDaily.cards.kpiProgress,
      revenueGrowthPct: data.chartDaily.cards.revenueGrowthPct,
    }
    : null;

  return {
    chartData,
    summaryData,
    loading,
  };
}
