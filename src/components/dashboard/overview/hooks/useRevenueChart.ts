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

// Helper function để tính toán date range cho các period
function calculateDateRange(period: ChartPeriod): { startDate?: string; endDate?: string } {
  const now = new Date();
  const endDate = now.toISOString();

  switch (period) {
    case ChartPeriod.LAST_6_MONTHS: {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 6);
      return { startDate: startDate.toISOString(), endDate };
    }
    case ChartPeriod.LAST_12_MONTHS: {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      return { startDate: startDate.toISOString(), endDate };
    }
    default:
      return {};
  }
}

// Helper function để tạo label cho date range
function formatDateRangeLabel(period: ChartPeriod, from?: Date, to?: Date): string {
  switch (period) {
    case ChartPeriod.LAST_6_MONTHS: {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 6);
      const endDate = new Date();
      return `${startDate.toLocaleDateString('vi-VN')} - ${endDate.toLocaleDateString('vi-VN')}`;
    }
    case ChartPeriod.LAST_12_MONTHS: {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      const endDate = new Date();
      return `${startDate.toLocaleDateString('vi-VN')} - ${endDate.toLocaleDateString('vi-VN')}`;
    }
    case ChartPeriod.CUSTOM:
      if (from && to) {
        return `${from.toLocaleDateString('vi-VN')} - ${to.toLocaleDateString('vi-VN')}`;
      }
      return 'Tùy chỉnh';
    default:
      return '';
  }
}

export function useRevenueChart() {
  const [activeFilter, setActiveFilter] = useState<ChartPeriod>(ChartPeriod.THIS_MONTH);
  const [customDateRangeLabel, setCustomDateRangeLabel] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [summaryData, setSummaryData] = useState<RevenueChartSummaryData | null>(null);
  const [isCustomDateRange, setIsCustomDateRange] = useState(false); // Track nếu đang dùng custom date range
  const [getRevenueChartData, { data, loading }] = useGetRevenueChartDataLazyQuery();

  // Gọi dữ liệu lần đầu
  useEffect(() => {
    const initialPeriod = ChartPeriod.THIS_MONTH;
    const dateRange = calculateDateRange(initialPeriod);

    setIsCustomDateRange(false);
    getRevenueChartData({
      variables: {
        filter: {
          period: initialPeriod,
          ...dateRange,
        },
      } as any,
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
    setIsCustomDateRange(false); // Reset custom date range flag

    // Tính toán date range cho các period cần thiết
    const dateRange = calculateDateRange(period);

    // Set label cho các period có date range
    if (period === ChartPeriod.LAST_6_MONTHS || period === ChartPeriod.LAST_12_MONTHS) {
      setCustomDateRangeLabel(formatDateRangeLabel(period));
      // Đối với 6 tháng và 12 tháng, gửi period là CUSTOM với startDate/endDate
      getRevenueChartData({
        variables: {
          filter: {
            period: ChartPeriod.CUSTOM,
            ...dateRange,
          },
        } as any,
        fetchPolicy: 'network-only',
      });
    } else {
      setCustomDateRangeLabel('');
      // Đối với các period khác, gửi period bình thường
      getRevenueChartData({
        variables: {
          filter: {
            period,
          },
        } as any,
        fetchPolicy: 'network-only',
      });
    }
  }

  // Chọn custom date
  function selectCustomDate(from: Date, to: Date) {
    setActiveFilter(ChartPeriod.CUSTOM);
    setIsCustomDateRange(true); // Set flag cho custom date range thực sự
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
    setCustomDateRangeLabel(formatDateRangeLabel(ChartPeriod.CUSTOM, from, to));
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
    isCustomDateRange,
  };
}
