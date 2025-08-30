/* eslint-disable style/indent */
/* eslint-disable react/no-array-index-key */
'use client';

import type { TransformedKpiData } from '@/types/kpi';
import CreateKpiDialog from '@/components/report-management/create-kpi-dialog';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { Progress } from '@/components/shadcn-ui/progress';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import { KpiCategory } from '@/generated/graphql';
import { useKpiData } from '@/hooks/kpi/use-kpi-data';
import {
  getKpiStatusLabel,
  KPI_CATEGORY_LABELS,
} from '@/utils/kpi-enum-mappings';
import {
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  Minus,
  Plus,
  Search,
  Target,
  TrendingDown,
  TrendingUp,
  XCircle,
} from 'lucide-react';

import { useMemo, useState } from 'react';
import { KpiDetailDialog } from './kpi-detail-dialog';

export default function KpisReportTab() {
  const [activeSubTab, setActiveSubTab] = useState('report');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  // Use real KPI data from GraphQL
  const {
    kpiOverview,
    kpiHistory,
    kpiReport,
    kpiOverviewSummary,
    filteredKpiList,
    error,
    refetch,
  } = useKpiData({
    autoFetch: true,
    filters: {
      search: searchTerm,
      category: selectedCategory,
    },
  });
  // Dialog state
  const [selectedKpi, setSelectedKpi] = useState<TransformedKpiData | null>(
    null,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleKpiClick = (kpi: TransformedKpiData) => {
    setSelectedKpi(kpi);
    setIsDialogOpen(true);
  };

  const handleEditKpi = (kpi: TransformedKpiData) => {
    setSelectedKpi(kpi);
    setIsDialogOpen(false); // Đóng detail dialog
    setIsEditDialogOpen(true); // Mở edit dialog
  };

  const handleDeleteKpi = () => {
    // Refresh data after successful deletion
    refetch();
  };

  // Helper function to render trend icons
  const renderTrendIcon = (trendType: 'up' | 'neutral' | 'down') => {
    switch (trendType) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'neutral':
        return <Minus className="h-4 w-4 text-yellow-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  // Handle search term changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  // Handle category filter changes
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  // Calculate summary data from API response
  const summaryData = useMemo(() => {
    return [
      {
        title: 'Tổng KPI',
        value: kpiOverviewSummary.totalActiveKpi,
        icon: <Target className="h-5 w-5 text-blue-600" />,
        iconBg: 'bg-blue-100',
      },
      {
        title: 'Đạt mục tiêu',
        value: kpiOverviewSummary.totalAchievedKpi,
        icon: <CheckCircle className="h-5 w-5 text-green-600" />,
        iconBg: 'bg-green-100',
      },
      {
        title: 'Cảnh báo',
        value: kpiOverviewSummary.totalWarningKpi,
        icon: <AlertTriangle className="h-5 w-5 text-orange-600" />,
        iconBg: 'bg-orange-100',
      },
      {
        title: 'Chưa đạt',
        value: kpiOverviewSummary.totalUnachievedKpi,
        icon: <XCircle className="h-5 w-5 text-red-600" />,
        iconBg: 'bg-red-100',
      },
    ];
  }, [kpiOverviewSummary]);

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Quản lý KPI</h2>
          <p className="text-slate-600">
            Theo dõi và quản lý các chỉ số hiệu quả quan trọng
          </p>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            className="border-slate-300 text-slate-700 hover:bg-slate-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 mr-2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            Xuất báo cáo
          </Button>
          <Button
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25"
            onClick={() => setIsCreateDialogOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Thêm KPI
          </Button>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-sm border-b border-slate-200/60 px-6">
        <Tabs
          value={activeSubTab}
          onValueChange={setActiveSubTab}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-4 bg-transparent h-auto p-0 gap-1">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-t-lg rounded-b-none py-4 px-3 text-sm font-medium transition-all duration-200 hover:bg-white/50"
            >
              Tổng quan
            </TabsTrigger>
            <TabsTrigger
              value="list"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-t-lg rounded-b-none py-4 px-3 text-sm font-medium transition-all duration-200 hover:bg-white/50"
            >
              Danh sách
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-t-lg rounded-b-none py-4 px-3 text-sm font-medium transition-all duration-200 hover:bg-white/50"
            >
              Lịch sử
            </TabsTrigger>
            <TabsTrigger
              value="report"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-t-lg rounded-b-none py-4 px-3 text-sm font-medium transition-all duration-200 hover:bg-white/50"
            >
              Báo cáo
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="px-6">
        <Tabs value={activeSubTab} className="w-full">
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kpiOverview.map((kpi, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm"
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpi.categoryBg}`}
                    >
                      {kpi.category}
                    </span>
                    {kpi.icon}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardTitle className="text-lg font-semibold text-slate-900">
                      {kpi.title}
                    </CardTitle>
                    <div className="flex items-center justify-between">
                      <p className="text-3xl font-bold text-slate-900">
                        {kpi.value}
                      </p>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">
                          Đơn vị:
                          {kpi.unit || 'N/A'}
                        </p>
                        <p className="text-xs text-slate-500">
                          Loại:
                          {kpi.type || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600">
                      Mục tiêu:
{' '}
{kpi.target}
                    </p>
                    <div className="flex items-center space-x-2">
                      <Progress value={kpi.progress} className="h-2 flex-1" />
                      <span className="text-sm font-medium text-slate-700">
                        {kpi.progress}
%
                      </span>
                    </div>
                    {/* Additional info row */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>
                          Phụ trách:
                          {kpi.responsible || 'Chưa phân công'}
                        </span>
                        <span
                          className={`px-2 py-1 rounded ${
                            kpi.status === 'ACTIVE'
                              ? 'bg-green-100 text-green-600'
                              : kpi.status === 'COMPLETED'
                                ? 'bg-blue-100 text-blue-600'
                                : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {getKpiStatusLabel(kpi.status)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {summaryData.map((item, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm"
                >
                  <CardContent className="flex items-center space-x-4 p-6">
                    <div className={`p-3 rounded-full ${item.iconBg}`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">{item.title}</p>
                      <p className="text-2xl font-bold text-slate-900">
                        {item.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="list">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input
                  placeholder="Tìm kiếm KPI..."
                  className="pl-9 pr-3 py-2 border rounded-md w-full"
                  value={searchTerm}
                  onChange={e => handleSearchChange(e.target.value)}
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2"
                  >
                    <span>{selectedCategory}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={() => handleCategoryChange('Tất cả')}
                  >
                    Tất cả
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      handleCategoryChange(
                        KPI_CATEGORY_LABELS[KpiCategory.SALES],
                      )}
                  >
                    {KPI_CATEGORY_LABELS[KpiCategory.SALES]}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      handleCategoryChange(
                        KPI_CATEGORY_LABELS[KpiCategory.MARKETING],
                      )}
                  >
                    {KPI_CATEGORY_LABELS[KpiCategory.MARKETING]}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      handleCategoryChange(
                        KPI_CATEGORY_LABELS[KpiCategory.OPERATIONS],
                      )}
                  >
                    {KPI_CATEGORY_LABELS[KpiCategory.OPERATIONS]}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      handleCategoryChange(
                        KPI_CATEGORY_LABELS[KpiCategory.FINANCE],
                      )}
                  >
                    {KPI_CATEGORY_LABELS[KpiCategory.FINANCE]}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Error state */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                  <span className="text-red-700">
                    Lỗi:
                    {error}
                  </span>
                </div>
                <Button
                  onClick={() => refetch()}
                  variant="outline"
                  size="sm"
                  className="mt-2 border-red-200 text-red-700 hover:bg-red-50"
                >
                  Thử lại
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {filteredKpiList.map((kpi, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  onClick={() => handleKpiClick(kpi)}
                >
                  <CardContent className="p-6">
                    {/* Summary View - Click to open detail dialog */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2 flex-1">
                        <CardTitle className="text-lg font-semibold text-slate-900">
                          {kpi.title}
                        </CardTitle>
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpi.categoryBg}`}
                        >
                          {kpi.category}
                        </span>
                        {/* Status badge */}
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                            kpi.status === 'ACTIVE'
                              ? 'bg-green-100 text-green-800'
                              : kpi.status === 'COMPLETED'
                                ? 'bg-blue-100 text-blue-800'
                                : kpi.status === 'CANCELLED'
                                  ? 'bg-red-100 text-red-800'
                                  : kpi.status === 'OVERDUE'
                                    ? 'bg-orange-100 text-orange-800'
                                    : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {getKpiStatusLabel(kpi.status)}
                        </span>
                      </div>

                      {/* Right side - Progress */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          {renderTrendIcon(kpi.trendIcon)}
                          <span className="text-sm font-medium text-slate-700">
                            {kpi.progress}
%
                          </span>
                          <Progress value={kpi.progress} className="h-2 w-20" />
                        </div>
                      </div>
                    </div>

                    {/* Summary Row */}
                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <p className="truncate flex-1 mr-4">{kpi.description}</p>
                      <div className="flex items-center space-x-4 text-xs">
                        <span>
                          <strong>{kpi.current}</strong>
{' '}
/
{kpi.target}
                        </span>
                        <span>
                          👤
                          {kpi.responsible}
                        </span>
                        <span className="text-blue-600 font-medium">
                          Click để xem chi tiết →
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="history">
            <div className="space-y-4">
              {kpiHistory.map((kpiGroup, groupIndex) => (
                <Card
                  key={groupIndex}
                  className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {kpiGroup.title}
                      </CardTitle>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpiGroup.category === 'Kinh doanh' ? 'bg-blue-100 text-blue-800' : kpiGroup.category === 'Marketing' ? 'bg-green-100 text-green-800' : kpiGroup.category === 'Vận hành' ? 'bg-purple-100 text-purple-800' : 'bg-yellow-100 text-yellow-800'}`}
                      >
                        {kpiGroup.category}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {kpiGroup.items.map((item, itemIndex) => (
                      <Card
                        key={itemIndex}
                        className="border-0 shadow-sm bg-white/80 backdrop-blur-sm"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-base font-bold text-slate-900">
                              {item.value}
{' '}
/
{item.target}
                            </p>
                            <div className="text-right">
                              <p className="text-sm font-medium text-slate-700">
                                {item.progress}
%
                              </p>
                              <p className="text-xs text-slate-500">
                                {item.date}
                              </p>
                              <p className="text-xs text-slate-500">
                                {item.responsible}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600">
                            {item.description}
{' '}
Chu kỳ:
{item.cycle}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="report">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-slate-900">
                    Tổng quan hiệu suất
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {kpiReport.performanceOverview.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <p className="text-sm text-slate-600">{item.label}</p>
                      <p className={`text-lg font-bold ${item.color}`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-slate-900">
                    Hiệu suất theo danh mục
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {kpiReport.performanceByCategory.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2">
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${item.categoryBg}`}
                        >
                          {item.category}
{' '}
(
{item.kpiCount}
{' '}
KPI)
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress value={item.progress} className="h-2 w-20" />
                        <span className="text-sm font-medium text-slate-700">
                          {item.progress}
%
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm mt-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-900">
                  Phân tích chi tiết
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-green-600 mb-2">
                    Top Performers
                  </h3>
                  {kpiReport.detailedAnalysis.topPerformers.length > 0
? (
                    <div className="space-y-2">
                      {kpiReport.detailedAnalysis.topPerformers.map(
                        (item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between"
                          >
                            <p className="text-sm text-slate-700">
                              {item.title}
                            </p>
                            <span className="text-sm font-medium text-slate-700">
                              {item.progress}
%
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  )
: (
                    <p className="text-sm text-slate-600">Không có dữ liệu.</p>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-orange-600 mb-2">
                    Needs Attention
                  </h3>
                  {kpiReport.detailedAnalysis.underPerformers
                    && kpiReport.detailedAnalysis.underPerformers.length > 0
? (
                    <div className="space-y-2">
                      {kpiReport.detailedAnalysis.underPerformers.map(
                        (item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between"
                          >
                            <p className="text-sm text-slate-700">
                              {item.title}
                            </p>
                            <span className="text-sm font-medium text-slate-700">
                              {item.progress}
%
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  )
: (
                    <p className="text-sm text-slate-600">Không có dữ liệu.</p>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-red-600 mb-2">
                    Critical Issues
                  </h3>
                  {kpiReport.detailedAnalysis.trends
                    && kpiReport.detailedAnalysis.trends.length > 0
? (
                    <div className="space-y-2">
                      {kpiReport.detailedAnalysis.trends.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between"
                        >
                          <p className="text-sm text-slate-700">
                            {item.category}
                          </p>
                          <div className="flex items-center space-x-2">
                            <span
                              className={`text-sm font-medium ${
                                item.trend === 'improving'
                                  ? 'text-green-600'
                                  : item.trend === 'declining'
                                    ? 'text-red-600'
                                    : 'text-slate-600'
                              }`}
                            >
                              {item.trend === 'improving'
                                ? '↗'
                                : item.trend === 'declining'
                                  ? '↘'
                                  : '→'}
                              {item.changePercent > 0 ? '+' : ''}
                              {item.changePercent}
%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
: (
                    <p className="text-sm text-slate-600">Không có dữ liệu.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* KPI Detail Dialog */}
      <KpiDetailDialog
        kpi={selectedKpi}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onEdit={handleEditKpi}
        onDelete={handleDeleteKpi}
      />

      {/* Create KPI Dialog */}
      <CreateKpiDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSuccess={() => {
          // Refresh data after successful creation
          refetch();
        }}
      />

      {/* Edit KPI Dialog */}
      <CreateKpiDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        mode="edit"
        kpi={selectedKpi?.rawData}
        onSuccess={() => {
          // Refresh data after successful update
          refetch();
          setIsEditDialogOpen(false);
        }}
      />
    </div>
  );
}
