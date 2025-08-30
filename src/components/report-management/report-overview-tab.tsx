/* eslint-disable react/no-array-index-key */
/* eslint-disable react-dom/no-missing-button-type */
/* eslint-disable react/no-nested-component-definitions */

'use client';

import { Card, CardContent } from '@/components/shadcn-ui/card';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { useFetchOverviewReportLazyQuery } from '@/generated/graphql';
import {
  AlertTriangle,
  BarChart3,
  DollarSign,
  MessageCircle,
  RefreshCw,
  Settings,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useOrderProvider } from '../order-management/components/order-provider';
import RecentReports from './report-recent-reports';

// Helper function to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

// Helper function to format percentage change
const formatPercentageChange = (percentage: number) => {
  const sign = percentage >= 0 ? '+' : '';
  return `${sign}${percentage.toFixed(1)}% so với tuần trước`;
};

// Helper function to get percentage color
const getPercentageColor = (percentage: number) => {
  return percentage >= 0 ? 'text-green-600' : 'text-red-600';
};

export default function OverviewReportTab() {
  const { handleActiveTab } = useOrderProvider();

  // Initialize the lazy query
  const [fetchOverviewReport, { data, loading, error }]
    = useFetchOverviewReportLazyQuery({
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
      onError: (error) => {
        console.error('Overview report fetch error:', error);
        toast.error('Không thể tải dữ liệu báo cáo tổng quan');
      },
    });

  // Fetch data when component mounts
  useEffect(() => {
    fetchOverviewReport();
  }, [fetchOverviewReport]);

  // Extract data from the query result
  const overviewData = data?.fetchOverviewReport;

  // Loading skeleton component for metric cards
  const MetricCardSkeleton = () => (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>
          <Skeleton className="w-12 h-12 rounded-xl" />
        </div>
      </CardContent>
    </Card>
  );

  // Error state component
  const ErrorState = () => (
    <Card className="border-0 shadow-lg bg-red-50/80 backdrop-blur-sm border-red-200">
      <CardContent className="p-6">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <RefreshCw className="w-6 h-6 text-red-600" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-red-900">Có lỗi xảy ra</h3>
            <p className="text-sm text-red-600 mt-1">
              {error?.message || 'Không thể tải dữ liệu báo cáo tổng quan'}
            </p>
          </div>
          <button
            onClick={() => fetchOverviewReport()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Thử lại
          </button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="grid grid-cols-4 gap-6">
        {/* Total Revenue Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <ErrorState />
        ) : (
          <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tổng doanh số
                  </p>
                  <p className="text-3xl font-bold text-green-600">
                    {overviewData?.totalRevenue
                      ? formatCurrency(overviewData.totalRevenue)
                      : '0 đ'}
                  </p>
                  <p
                    className={`text-sm ${getPercentageColor(overviewData?.percentageTotalRevenueChange || 0)}`}
                  >
                    {overviewData?.percentageTotalRevenueChange !== undefined
                      ? formatPercentageChange(
                          overviewData.percentageTotalRevenueChange,
                        )
                      : 'Không có dữ liệu'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Orders Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <ErrorState />
        ) : (
          <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Số đơn bán
                  </p>
                  <p className="text-3xl font-bold text-blue-600">
                    {overviewData?.orders || 0}
                  </p>
                  <p
                    className={`text-sm ${getPercentageColor(overviewData?.percentageOrdersChange || 0)}`}
                  >
                    {overviewData?.percentageOrdersChange !== undefined
                      ? formatPercentageChange(
                          overviewData.percentageOrdersChange,
                        )
                      : 'Không có dữ liệu'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Current Conversion Stats Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <ErrorState />
        ) : (
          <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tỷ lệ chốt TB
                  </p>
                  <p className="text-3xl font-bold text-purple-600">
                    {overviewData?.currentConversionStats
                      ? `${overviewData.currentConversionStats.toFixed(1)}%`
                      : '0%'}
                  </p>
                  <p
                    className={`text-sm ${getPercentageColor(overviewData?.percentageConversionStats || 0)}`}
                  >
                    {overviewData?.percentageConversionStats !== undefined
                      ? formatPercentageChange(
                          overviewData.percentageConversionStats,
                        )
                      : 'Không có dữ liệu'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Average Conversion Rate Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <ErrorState />
        ) : (
          <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tỷ lệ chuyển đổi TB
                  </p>
                  <p className="text-3xl font-bold text-orange-600">
                    {overviewData?.averageConversionRateChange
                      ? `${overviewData.averageConversionRateChange.toFixed(1)}%`
                      : '0%'}
                  </p>
                  <p
                    className={`text-sm ${getPercentageColor(overviewData?.percentageAverageConversionRateChange || 0)}`}
                  >
                    {overviewData?.percentageAverageConversionRateChange
                      !== undefined
                      ? formatPercentageChange(
                          overviewData.percentageAverageConversionRateChange,
                        )
                      : 'Không có dữ liệu'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Enhanced Report Categories */}
      <div className="grid grid-cols-3 gap-6">
        {[
          {
            title: 'Báo cáo Doanh số',
            desc: 'Theo dõi doanh thu và hiệu quả bán hàng',
            icon: BarChart3,
            color: 'blue',
            value: 'revenue',
          },
          {
            title: 'Hiệu suất Sales',
            desc: 'Đánh giá hiệu quả bán hàng của từng sales',
            icon: Users,
            color: 'green',
            value: 'performance',
          },
          {
            title: 'Quy trình Bán hàng',
            desc: 'Phân tích funnel chuyển đổi',
            icon: TrendingUp,
            color: 'purple',
            value: 'process',
          },
          {
            title: 'Nguồn Lead',
            desc: 'Hiệu quả các kênh marketing',
            icon: MessageCircle,
            color: 'orange',
            value: 'leads',
          },
          {
            title: 'Tỷ lệ Hủy đơn',
            desc: 'Phân tích đơn hàng bị hủy và nguyên nhân',
            icon: AlertTriangle,
            color: 'red',
            value: 'cancellation',
          },
          {
            title: 'Báo cáo Tùy chỉnh',
            desc: 'Tạo và lưu báo cáo riêng',
            icon: Settings,
            color: 'blue',
            value: 'settings',
          },
        ].map((category, index) => (
          <Card
            key={index}
            className={`border-0 shadow-lg shadow-${category.color}-500/10 bg-gradient-to-br from-white to-${category.color}-50/30 hover:shadow-xl hover:shadow-${category.color}-500/15 transition-all duration-300 cursor-pointer group`}
            onClick={() => handleActiveTab(category?.value)}
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 bg-gradient-to-br from-${category.color}-500 to-${category.color}-600 rounded-xl shadow-lg shadow-${category.color}-500/25 group-hover:scale-110 transition-transform duration-200`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-600">{category.desc}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <RecentReports />
    </div>
  );
}
