'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import BadgeStatus from '@/components/ui/badge-status';
import { useFetchLeadSourceReportLazyQuery } from '@/generated/graphql';
import { Download, MessageCircle, RefreshCw, Target } from 'lucide-react';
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

// Helper function to get source icon and color
const getSourceConfig = (source: string) => {
  const lowerSource = source.toLowerCase();
  if (lowerSource.includes('zalo')) {
    return { icon: MessageCircle, color: 'blue', bgColor: 'blue-100', textColor: 'blue-600' };
  } else if (lowerSource.includes('facebook') || lowerSource.includes('fb')) {
    return { icon: MessageCircle, color: 'indigo', bgColor: 'indigo-100', textColor: 'indigo-600' };
  } else if (lowerSource.includes('manual') || lowerSource.includes('nhập tay')) {
    return { icon: Target, color: 'green', bgColor: 'green-100', textColor: 'green-600' };
  } else {
    return { icon: MessageCircle, color: 'gray', bgColor: 'gray-100', textColor: 'gray-600' };
  }
};

// Loading skeleton component
const LeadSourceSkeleton = () => (
  <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm" data-testid="skeleton">
    <CardHeader className="pb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Skeleton className="w-9 h-9 rounded-lg" />
          <Skeleton className="h-6 w-20" />
        </div>
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-8" />
      </div>
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-24" />
      </div>
      <Skeleton className="h-3 w-full rounded-full" />
    </CardContent>
  </Card>
);

// Error state component
type ErrorStateProps = {
  error?: Error | null;
  onRetry: () => void;
};

const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
  <Card className="border-0 shadow-lg bg-red-50/80 backdrop-blur-sm border-red-200 col-span-3">
    <CardContent className="p-8">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
          <RefreshCw className="w-6 h-6 text-red-600" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-medium text-red-900">Có lỗi xảy ra</h3>
          <p className="text-sm text-red-600 mt-1">
            {error?.message || 'Không thể tải dữ liệu báo cáo nguồn lead'}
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

export default function LeadReportTab() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Initialize the lazy query
  const [fetchLeadSourceReport, { data, loading, error }] = useFetchLeadSourceReportLazyQuery({
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
    onError: (error) => {
      console.error('Lead source report fetch error:', error);
      toast.error('Không thể tải dữ liệu báo cáo nguồn lead');
    },
  });

  // Fetch data when component mounts or period changes
  useEffect(() => {
    const dateRange = getDateRange(selectedPeriod);
    fetchLeadSourceReport({
      variables: {
        range: dateRange,
      },
    });
  }, [fetchLeadSourceReport, selectedPeriod]);

  // Extract data from the query result
  const leadSourceData = data?.fetchLeadSourceReport || [];

  // Handle period change
  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
  };

  // Retry function for error state
  const handleRetry = () => {
    const dateRange = getDateRange(selectedPeriod);
    fetchLeadSourceReport({
      variables: {
        range: dateRange,
      },
    });
  };

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Nguồn Lead</h2>
          <p className="text-slate-600">Phân tích hiệu quả các kênh marketing</p>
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
          <Button variant="outline" className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
        </div>
      </div>

      {/* Enhanced Lead Sources */}
      <div className="grid grid-cols-3 gap-8">
        {loading
          ? (
              // Show loading skeletons
              Array.from({ length: 3 }, (_, index) => (
                <LeadSourceSkeleton key={`skeleton-${index}`} />
              ))
            )
          : error
            ? (
                // Show error state
                <ErrorState error={error} onRetry={handleRetry} />
              )
            : leadSourceData.length === 0
              // eslint-disable-next-line style/multiline-ternary
              ? (
                  <Card className="border-0 shadow-lg bg-gray-50/80 backdrop-blur-sm col-span-3">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <MessageCircle className="w-6 h-6 text-gray-400" />
                        </div>
                        <div className="text-center">
                          <h3 className="text-lg font-medium text-gray-900">Không có dữ liệu</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Chưa có dữ liệu nguồn lead cho khoảng thời gian này
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
            // Show actual data
                  leadSourceData.map((source, index) => {
                    const config = getSourceConfig(source.source);
                    const IconComponent = config.icon;

                    return (
                      <Card
                        key={source.source}
                        className={`border-0 shadow-xl shadow-${config.color}-500/10 bg-gradient-to-br from-white to-${config.color}-50/30 hover:shadow-2xl hover:shadow-${config.color}-500/20 transition-all duration-300 group`}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 bg-${config.bgColor} rounded-lg group-hover:bg-${config.bgColor} transition-colors`}>
                                <IconComponent className={`w-5 h-5 text-${config.textColor}`} />
                              </div>
                              <CardTitle className="text-lg font-semibold text-slate-900 capitalize">
                                {source.source}
                              </CardTitle>
                            </div>
                            <BadgeStatus className={`bg-${config.color}-600 hover:bg-${config.color}-700 shadow-sm`}>
                              {source.count}
                              {' '}
                              leads
                            </BadgeStatus>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-600">Số leads:</span>
                            <span className="font-bold text-slate-900">{source.count}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-600">Doanh số:</span>
                            <span className="font-bold text-green-600">
                              {source.revenue ? formatCurrency(source.revenue) : '0 đ'}
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                            <div
                              className={`bg-gradient-to-r from-${config.color}-500 to-${config.color}-600 h-3 rounded-full transition-all duration-1000 ease-out`}
                              style={{
                                width: `${Math.min((source.count / Math.max(...leadSourceData.map(s => s.count))) * 100, 100)}%`,
                                animationDelay: `${index * 200}ms`,
                              }}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
      </div>
    </div>
  );
}
