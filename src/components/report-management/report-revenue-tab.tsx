/* eslint-disable react/no-array-index-key */

'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { columnTableRevenueDetail } from '@/configs/columns/report';
import {
  OrderState,
  useFetchRevenueReportLazyQuery,
} from '@/generated/graphql';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  CheckCircle,
  DollarSign,
  Download,
  Filter,
  RefreshCw,
  ShoppingCart,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import ReactTableGridCustom from '../react-table-grid-custom';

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
  return `${sign}${percentage.toFixed(1)}%`;
};

// Helper function to get percentage color and icon
const getPercentageDisplay = (percentage: number) => {
  const isPositive = percentage >= 0;
  return {
    color: isPositive ? 'text-green-600' : 'text-red-500',
    icon: isPositive ? ArrowUpRight : ArrowDownRight,
    text: formatPercentageChange(percentage),
  };
};

// Loading skeleton component for metric cards
const MetricCardSkeleton = () => (
  <Card
    className="border-0 shadow-lg bg-white/80 backdrop-blur-sm group"
    data-testid="skeleton"
  >
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-32" />
          <div className="flex items-center space-x-1">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-12" />
          </div>
        </div>
        <Skeleton className="w-12 h-12 rounded-xl" />
      </div>
    </CardContent>
  </Card>
);

// Error state component
type ErrorStateProps = {
  error?: Error | null;
  onRetry: () => void;
};

const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
  <Card className="border-0 shadow-lg bg-red-50/80 backdrop-blur-sm border-red-200 col-span-4">
    <CardContent className="p-8">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
          <RefreshCw className="w-6 h-6 text-red-600" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-medium text-red-900">Có lỗi xảy ra</h3>
          <p className="text-sm text-red-600 mt-1">
            {error?.message || 'Không thể tải dữ liệu báo cáo doanh số'}
          </p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Thử lại
        </button>
      </div>
    </CardContent>
  </Card>
);

export default function RevenueReportTab() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Initialize the lazy query
  const [fetchRevenueReport, { data, loading, error }]
    = useFetchRevenueReportLazyQuery({
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
      onError: (error) => {
        console.error('Revenue report fetch error:', error);
        toast.error('Không thể tải dữ liệu báo cáo doanh số');
      },
    });

  // Fetch data when component mounts
  useEffect(() => {
    fetchRevenueReport();
  }, [fetchRevenueReport]);

  // Extract data from the query result
  const revenueData = data?.fetchRevenueReport;

  // Handle period change
  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
    // Note: Since the API doesn't accept date range parameters, we just update the state
    // In a real implementation, you might want to refetch or filter data client-side
  };

  // Retry function for error state
  const handleRetry = () => {
    fetchRevenueReport();
  };

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Doanh số</h2>
          <p className="text-slate-600">
            Theo dõi doanh thu và hiệu quả bán hàng
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-36 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent"
          >
            <Filter className="w-4 h-4 mr-2" />
            Lọc
          </Button>
          <Button
            variant="outline"
            className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent"
          >
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
          <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25">
            Tạo báo cáo
          </Button>
        </div>
      </div>

      {/* Enhanced Revenue Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {/* Total Revenue Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <ErrorState error={error} onRetry={handleRetry} />
        ) : (
          <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tổng doanh số
                  </p>
                  <p className="text-3xl font-bold text-green-600">
                    {revenueData?.totalRevenue
                      ? formatCurrency(revenueData.totalRevenue)
                      : '0 đ'}
                  </p>
                  <div className="flex items-center space-x-1">
                    {(() => {
                      const display = getPercentageDisplay(
                        revenueData?.percentageTotalRevenueChange || 0,
                      );
                      const IconComponent = display.icon;
                      return (
                        <>
                          <IconComponent
                            className={`w-4 h-4 ${display.color}`}
                          />
                          <span
                            className={`text-sm font-medium ${display.color}`}
                          >
                            {display.text}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25 group-hover:scale-110 transition-transform duration-200">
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
          <div />
        ) : (
          // Empty div to maintain grid layout when error is shown in first card
          <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Số đơn bán
                  </p>
                  <p className="text-3xl font-bold text-blue-600">
                    {revenueData?.orders || 0}
                  </p>
                  <div className="flex items-center space-x-1">
                    {(() => {
                      const display = getPercentageDisplay(
                        revenueData?.percentageOrdersChange || 0,
                      );
                      const IconComponent = display.icon;
                      return (
                        <>
                          <IconComponent
                            className={`w-4 h-4 ${display.color}`}
                          />
                          <span
                            className={`text-sm font-medium ${display.color}`}
                          >
                            {display.text}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-200">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Average Conversion Rate Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <div /> // Empty div to maintain grid layout when error is shown in first card
        ) : (
          <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tỷ lệ chuyển đổi TB
                  </p>
                  <p className="text-3xl font-bold text-purple-600">
                    {revenueData?.averageConversionRateChange
                      ? `${revenueData.averageConversionRateChange.toFixed(1)}%`
                      : '0%'}
                  </p>
                  <div className="flex items-center space-x-1">
                    {(() => {
                      const display = getPercentageDisplay(
                        revenueData?.percentageAverageConversionRateChange || 0,
                      );
                      const IconComponent = display.icon;
                      return (
                        <>
                          <IconComponent
                            className={`w-4 h-4 ${display.color}`}
                          />
                          <span
                            className={`text-sm font-medium ${display.color}`}
                          >
                            {display.text}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-200">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Payment Rate Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : error ? (
          <div /> // Empty div to maintain grid layout when error is shown in first card
        ) : (
          <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">
                    Tỷ lệ thanh toán
                  </p>
                  <p className="text-3xl font-bold text-orange-600">
                    {revenueData?.paymentRate
                      ? `${revenueData.paymentRate.toFixed(1)}%`
                      : '0%'}
                  </p>
                  <div className="flex items-center space-x-1">
                    {(() => {
                      const display = getPercentageDisplay(
                        revenueData?.percentagePaymentRateChange || 0,
                      );
                      const IconComponent = display.icon;
                      return (
                        <>
                          <IconComponent
                            className={`w-4 h-4 ${display.color}`}
                          />
                          <span
                            className={`text-sm font-medium ${display.color}`}
                          >
                            {display.text}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25 group-hover:scale-110 transition-transform duration-200">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Enhanced Order Status and Revenue Trend */}
      <div className="grid grid-cols-2 gap-8">
        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Phân loại đơn hàng theo trạng thái
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              {
                label: 'Đã thanh toán',
                count: 75,
                percentage: 60,
                color: 'bg-green-500',
                key: OrderState.COMPLETED,
              },
              {
                label: 'Chưa thanh toán',
                count: 30,
                percentage: 24,
                color: 'bg-yellow-500',
                key: OrderState.CONFIRMED,
              },
              {
                label: 'Chờ hợp đồng',
                count: 15,
                percentage: 12,
                color: 'bg-blue-500',
                key: OrderState.DRAFT,
              },
              {
                label: 'Đang soạn HĐ',
                count: 3,
                percentage: 2,
                color: 'bg-purple-500',
                key: OrderState.PENDING,
              },
              {
                label: 'Đã hủy',
                count: 2,
                percentage: 2,
                color: 'bg-red-500',
                key: OrderState.CANCELLED,
              },
            ].map((item, index) => {
              const current = data?.fetchRevenueReport?.orderState?.find(
                data => data?.state === item?.key,
              );
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 ${item.color} rounded-full shadow-sm`}
                      >
                      </div>
                      <span className="font-medium text-slate-900">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-bold text-slate-900">
                        {current?.count ?? 0}
                      </span>
                      <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                        (
                        {current?.percentage ?? 0}
                        %)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`${item.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        width: `${current?.percentage ?? 0}%`,
                        animationDelay: `${index * 200}ms`,
                      }}
                    >
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Xu hướng doanh số 7 ngày
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-xl border border-slate-200">
              <div className="text-center space-y-2">
                <BarChart3 className="w-12 h-12 text-slate-400 mx-auto" />
                <p className="text-slate-500 font-medium">
                  Biểu đồ xu hướng doanh số
                </p>
                <p className="text-sm text-slate-400">
                  Dữ liệu sẽ được hiển thị tại đây
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Daily Revenue Details */}
      <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Chi tiết doanh số theo ngày
              </CardTitle>
              <p className="text-sm text-slate-600 mt-1">
                Thống kê chi tiết theo từng ngày trong tuần
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-200 bg-transparent"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Chọn ngày
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ReactTableGridCustom
            hiddenPagination
            columns={columnTableRevenueDetail()}
            data={data?.fetchRevenueReport?.revenueByDateDto ?? []}
            headerRowHeight={60}
          />
        </CardContent>
      </Card>
    </div>
  );
}
