/* eslint-disable style/multiline-ternary */
'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import BadgeStatus from '@/components/ui/badge-status';
import { useFetchPerformanceReportLazyQuery } from '@/generated/graphql';
import { DollarSign, Download, Eye, ShoppingCart, Target, Users } from 'lucide-react';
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
  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm" data-testid="skeleton">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-20" />
        </div>
        <Skeleton className="w-12 h-12 rounded-xl" />
      </div>
    </CardContent>
  </Card>
);

export default function PerformanceReportTab() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Initialize the lazy query
  const [fetchPerformanceReport, { data, loading }] = useFetchPerformanceReportLazyQuery({
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
    onError: (error) => {
      console.error('Performance report fetch error:', error);
      toast.error('Không thể tải dữ liệu báo cáo hiệu suất');
    },
  });

  // Fetch data when component mounts or period changes
  useEffect(() => {
    const dateRange = getDateRange(selectedPeriod);
    fetchPerformanceReport({
      variables: {
        range: dateRange,
      },
    });
  }, [fetchPerformanceReport, selectedPeriod]);

  // Extract data from the query result
  const performanceData = data?.fetchPerformanceReport;

  // Handle period change
  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
  };

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Hiệu suất Sales</h2>
          <p className="text-slate-600">Đánh giá hiệu quả bán hàng của từng sales</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-36 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Xuất Excel
          </Button>
        </div>
      </div>

      {/* Enhanced Performance Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {/* Lead Assigned Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : (
          <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">Tổng Lead được giao</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {performanceData?.leadAssigned || 0}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Order Count Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : (
          <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">Tổng đơn chốt</p>
                  <p className="text-3xl font-bold text-green-600">
                    {performanceData?.orderCount || 0}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Conversion Rate Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : (
          <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">Tỷ lệ chốt TB</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {performanceData?.currentConversionStatsPercentage ? `${performanceData.currentConversionStatsPercentage.toFixed(1)}%` : '0%'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Revenue Card */}
        {loading ? (
          <MetricCardSkeleton />
        ) : (
          <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-600">Tổng doanh số</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {performanceData?.revenue ? formatCurrency(performanceData.revenue) : '0 đ'}
                  </p>
                </div>
                <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Enhanced Sales Performance Table */}
      <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900">Bảng hiệu suất Sales</CardTitle>
          <p className="text-sm text-slate-600 mt-1">Chi tiết hiệu quả bán hàng của từng sales</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Sales</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Team</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Lead được giao</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Đơn chốt</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Tỷ lệ chốt</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Doanh số</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Nguồn Lead</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 font-medium text-slate-900">Nguyễn Văn An</td>
                  <td className="py-4 px-4">
                    <BadgeStatus className="border-blue-200 text-blue-700 bg-blue-50">
                      Team A
                    </BadgeStatus>
                  </td>
                  <td className="py-4 px-4 text-slate-900">45</td>
                  <td className="py-4 px-4 text-slate-900">18</td>
                  <td className="py-4 px-4">
                    <BadgeStatus className="bg-yellow-100 text-yellow-700 border-yellow-200">
                      40%
                    </BadgeStatus>
                  </td>
                  <td className="py-4 px-4 font-bold text-green-600">125.000.000 đ</td>
                  <td className="py-4 px-4">
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Zalo: 25</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        <span>FB: 15</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                        <span>Manual: 5</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Button variant="ghost" size="sm" className="hover:bg-slate-100">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 font-medium text-slate-900">Trần Thị Bình</td>
                  <td className="py-4 px-4">
                    <BadgeStatus className="border-green-200 text-green-700 bg-green-50">
                      Team B
                    </BadgeStatus>
                  </td>
                  <td className="py-4 px-4 text-slate-900">38</td>
                  <td className="py-4 px-4 text-slate-900">22</td>
                  <td className="py-4 px-4">
                    <BadgeStatus className="bg-blue-600 hover:bg-blue-700">58%</BadgeStatus>
                  </td>
                  <td className="py-4 px-4 font-bold text-green-600">180.000.000 đ</td>
                  <td className="py-4 px-4">
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Zalo: 20</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        <span>FB: 12</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                        <span>Manual: 6</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Button variant="ghost" size="sm" className="hover:bg-slate-100">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
