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
import { useFetchOrderCancelReportLazyQuery } from '@/generated/graphql';
import {
  AlertTriangle,
  DollarSign,
  Download,
  RefreshCw,
  TrendingDown,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

// Helper function to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

// Helper function to get date range based on period
const getDateRange = (period: string) => {
  const now = new Date();
  const startDate = new Date();

  switch (period) {
    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      break;
    case 'quarter':
      startDate.setMonth(now.getMonth() - 3);
      break;
    default:
      startDate.setDate(now.getDate() - 7);
  }

  return {
    startDate: startDate.toISOString(),
    endDate: now.toISOString(),
  };
};

// Loading skeleton component for metric cards
const MetricCardSkeleton = () => (
  <Card
    className="border-0 shadow-lg bg-white/80 backdrop-blur-sm"
    data-testid="skeleton"
  >
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-16" />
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
  <Card className="border-0 shadow-lg bg-red-50/80 backdrop-blur-sm border-red-200">
    <CardContent className="p-6">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
          <RefreshCw className="w-6 h-6 text-red-600" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-medium text-red-900">Có lỗi xảy ra</h3>
          <p className="text-sm text-red-600 mt-1">
            {error?.message || 'Không thể tải dữ liệu báo cáo hủy đơn'}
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

export default function CancellationReportTab() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Initialize the lazy query
  const [fetchOrderCancelReport, { data, loading, error }]
    = useFetchOrderCancelReportLazyQuery({
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
      onError: (error) => {
        console.error('Order cancel report fetch error:', error);
        toast.error('Không thể tải dữ liệu báo cáo hủy đơn');
      },
    });

  // Fetch data when component mounts or period changes
  useEffect(() => {
    const dateRange = getDateRange(selectedPeriod);
    fetchOrderCancelReport({
      variables: {
        range: dateRange,
      },
    });
  }, [fetchOrderCancelReport, selectedPeriod]);

  // Extract data from the query result
  const cancelData = data?.fetchOrderCancelReport;

  // Handle period change
  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
  };

  // Retry function for error state
  const handleRetry = () => {
    const dateRange = getDateRange(selectedPeriod);
    fetchOrderCancelReport({
      variables: {
        range: dateRange,
      },
    });
  };

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Báo cáo Tỷ lệ Hủy đơn
          </h2>
          <p className="text-slate-600">
            Phân tích các đơn hàng bị hủy và nguyên nhân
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
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
        </div>
      </div>

      {/* Enhanced Cancellation Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {/* Total Cancelled Card */}
        {loading
          ? (
              <MetricCardSkeleton />
            )
          : error
            ? (
                <ErrorState error={error} onRetry={handleRetry} />
              )
            : (
                <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-600">Đơn hủy</p>
                        <p className="text-3xl font-bold text-red-600">
                          {cancelData?.totalCancelled || 0}
                        </p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                        <AlertTriangle className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

        {/* Cancel Rate Card */}
        {loading
          ? (
              <MetricCardSkeleton />
            )
          : error
            ? (
                <ErrorState error={error} onRetry={handleRetry} />
              )
            : (
                <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-600">
                          Tỷ lệ hủy
                        </p>
                        <p className="text-3xl font-bold text-red-600">
                          {cancelData?.cancelRate
                            ? `${cancelData.cancelRate.toFixed(1)}%`
                            : '0%'}
                        </p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                        <TrendingDown className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

        {/* Total Cancelled Value Card */}
        {loading
          ? (
              <MetricCardSkeleton />
            )
          : error
            ? (
                <ErrorState error={error} onRetry={handleRetry} />
              )
            : (
                <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-600">
                          Giá trị mất
                        </p>
                        <p className="text-3xl font-bold text-red-600">
                          {cancelData?.totalCancelledValue
                            ? formatCurrency(cancelData.totalCancelledValue)
                            : '0 đ'}
                        </p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                        <DollarSign className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

        {/* Main Reason Card - Static for now since API doesn't provide this data */}
        {loading
          ? (
              <MetricCardSkeleton />
            )
          : error
            ? (
                <ErrorState error={error} onRetry={handleRetry} />
              )
            : (
                <Card className="border-0 shadow-lg shadow-slate-500/10 bg-gradient-to-br from-white to-slate-50/30 hover:shadow-xl hover:shadow-slate-500/15 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-600">
                          Lý do chính
                        </p>
                        <p className="text-lg font-bold text-slate-900">Khách hủy</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl shadow-lg shadow-slate-500/25">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
      </div>

      {/* Enhanced Cancellation Reasons */}
      <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900">
            Phân tích lý do hủy đơn
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            {
              reason: 'Khách hủy',
              count: 7,
              percentage: 58,
              color: 'bg-red-500',
            },
            {
              reason: 'Sai hợp đồng',
              count: 3,
              percentage: 25,
              color: 'bg-yellow-500',
            },
            {
              reason: 'Chưa thanh toán',
              count: 2,
              percentage: 17,
              color: 'bg-blue-500',
            },
          ].map((item, index) => (
            <div key={item.reason} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-4 h-4 ${item.color} rounded-full shadow-sm`}
                  >
                  </div>
                  <span className="font-medium text-slate-900">
                    {item.reason}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="font-bold text-slate-900">
                    {item.count}
                    {' '}
                    đơn
                  </span>
                  <span className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    {item.percentage}
                    %
                  </span>
                </div>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`${item.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                  style={{
                    width: `${item.percentage}%`,
                    animationDelay: `${index * 200}ms`,
                  }}
                >
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
