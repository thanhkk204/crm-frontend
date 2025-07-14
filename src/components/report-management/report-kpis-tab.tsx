'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { Progress } from '@/components/shadcn-ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import { AlertTriangle, ArrowUpRight, CheckCircle, ChevronDown, Plus, Search, Target, TrendingUp, XCircle } from 'lucide-react';

import { useMemo, useState } from 'react';

export default function KpisReportTab() {
  const [activeSubTab, setActiveSubTab] = useState('report'); // Set default to 'report' as per new request
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [selectedFrequency, setSelectedFrequency] = useState('Tất cả');

  const kpiDataOverview = [
    {
      category: 'Kinh doanh',
      title: 'Doanh số tháng',
      value: '450.000.000 ₫',
      target: '500.000.000 ₫',
      progress: 90,
      icon: <TrendingUp className="h-4 w-4 text-green-500" />,
      iconBg: 'bg-green-100',
      categoryBg: 'bg-blue-100 text-blue-800',
    },
    {
      category: 'Marketing',
      title: 'Số leads mới',
      value: '285',
      target: '300',
      progress: 95,
      icon: <TrendingUp className="h-4 w-4 text-green-500" />,
      iconBg: 'bg-green-100',
      categoryBg: 'bg-green-100 text-green-800',
    },
    {
      category: 'Kinh doanh',
      title: 'Tỷ lệ chuyển đổi',
      value: '25%',
      target: '30%',
      progress: 83,
      icon: <ArrowUpRight className="h-4 w-4 text-red-500" />,
      iconBg: 'bg-red-100',
      categoryBg: 'bg-blue-100 text-blue-800',
    },
    {
      category: 'Vận hành',
      title: 'Doanh thu/nhân viên',
      value: '180.000.000 ₫',
      target: '200.000.000 ₫',
      progress: 90,
      icon: <TrendingUp className="h-4 w-4 text-green-500" />,
      iconBg: 'bg-green-100',
      categoryBg: 'bg-purple-100 text-purple-800',
    },
    {
      category: 'Vận hành',
      title: 'Chỉ số hài lòng KH',
      value: '4,2',
      target: '4,5',
      progress: 93,
      icon: <TrendingUp className="h-4 w-4 text-orange-500" />,
      iconBg: 'bg-orange-100',
      categoryBg: 'bg-purple-100 text-purple-800',
    },
    {
      category: 'Tài chính',
      title: 'Chi phí vận hành',
      value: '120.000.000 ₫',
      target: '100.000.000 ₫',
      progress: 83,
      icon: <ArrowUpRight className="h-4 w-4 text-red-500" />,
      iconBg: 'bg-red-100',
      categoryBg: 'bg-yellow-100 text-yellow-800',
    },
  ];

  const kpiDataList = [
    {
      title: 'Doanh số tháng',
      category: 'Kinh doanh',
      frequency: 'Hàng tháng',
      description: 'Tổng doanh số bán hàng trong tháng',
      current: '450.000.000 ₫',
      target: '500.000.000 ₫',
      responsible: 'Trần Thị Bình',
      progress: 90,
      trendIcon: <TrendingUp className="h-4 w-4 text-green-500" />,
      categoryBg: 'bg-blue-100 text-blue-800',
    },
    {
      title: 'Số leads mới',
      category: 'Marketing',
      frequency: 'Hàng tháng',
      description: 'Số lượng leads mới được tạo trong tháng',
      current: '285',
      target: '300',
      responsible: 'Lê Văn Dũng',
      progress: 95,
      trendIcon: <TrendingUp className="h-4 w-4 text-green-500" />,
      categoryBg: 'bg-green-100 text-green-800',
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      category: 'Kinh doanh',
      frequency: 'Hàng tháng',
      description: 'Tỷ lệ chuyển đổi từ leads thành khách hàng',
      current: '25%',
      target: '30%',
      responsible: 'Trần Thị Bình',
      progress: 83,
      trendIcon: <ArrowUpRight className="h-4 w-4 text-red-500" />,
      categoryBg: 'bg-blue-100 text-blue-800',
    },
    {
      title: 'Doanh thu/nhân viên',
      category: 'Vận hành',
      frequency: 'Hàng tháng',
      description: 'Tổng doanh thu được tạo ra bởi mỗi nhân viên',
      current: '180.000.000 ₫',
      target: '200.000.000 ₫',
      responsible: 'Nguyễn Văn A',
      progress: 90,
      trendIcon: <TrendingUp className="h-4 w-4 text-green-500" />,
      categoryBg: 'bg-purple-100 text-purple-800',
    },
  ];

  const kpiHistoryData = [
    {
      title: 'Doanh số tháng',
      category: 'Kinh doanh',
      items: [
        {
          value: '450.000.000 ₫',
          target: '500.000.000 ₫',
          description: 'Doanh số tháng 6 đang khả quan',
          cycle: '2025-06',
          progress: 90,
          date: '11/6/2025',
          responsible: 'Trần Thị Bình',
        },
        {
          value: '480.000.000 ₫',
          target: '500.000.000 ₫',
          description: 'Đạt 96% mục tiêu tháng 5',
          cycle: '2025-05',
          progress: 96,
          date: '31/5/2025',
          responsible: 'Trần Thị Bình',
        },
      ],
    },
    {
      title: 'Số leads mới',
      category: 'Marketing',
      items: [
        {
          value: '285',
          target: '300',
          description: 'Cần tăng cường hoạt động marketing',
          cycle: '2025-06',
          progress: 95,
          date: '11/6/2025',
          responsible: 'Lê Văn Dũng',
        },
      ],
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      category: 'Kinh doanh',
      items: [
        {
          value: '25%',
          target: '30%',
          description: 'Cần cải thiện quy trình bán hàng',
          cycle: '2025-06',
          progress: 83,
          date: '11/6/2025',
          responsible: 'Trần Thị Bình',
        },
      ],
    },
    {
      title: 'Doanh thu/nhân viên',
      category: 'Vận hành',
      items: [
        {
          value: '180.000.000 ₫',
          target: '200.000.000 ₫',
          description: 'Hiệu suất làm việc ổn định',
          cycle: '2025-06',
          progress: 90,
          date: '11/6/2025',
          responsible: 'Nguyễn Văn An',
        },
      ],
    },
  ];

  const kpiReportData = {
    performanceOverview: [
      { label: 'Tỷ lệ đạt mục tiêu', value: '0%', color: 'text-green-600' },
      { label: 'Điểm trung bình', value: '89%', color: 'text-slate-900' },
      { label: 'Xu hướng tăng trưởng', value: '4/6', color: 'text-green-600' },
    ],
    performanceByCategory: [
      { category: 'Kinh doanh', kpiCount: 2, progress: 87, categoryBg: 'bg-blue-100 text-blue-800' },
      { category: 'Marketing', kpiCount: 1, progress: 95, categoryBg: 'bg-green-100 text-green-800' },
      { category: 'Vận hành', kpiCount: 2, progress: 92, categoryBg: 'bg-purple-100 text-purple-800' },
      { category: 'Tài chính', kpiCount: 1, progress: 83, categoryBg: 'bg-yellow-100 text-yellow-800' },
    ],
    detailedAnalysis: {
      topPerformers: [
        { title: 'Doanh số tháng', progress: 90 },
        { title: 'Số leads mới', progress: 95 },
      ],
      needsAttention: [
        { title: 'Tỷ lệ chuyển đổi', progress: 83 },
        { title: 'Chi phí vận hành', progress: 83 },
        { title: 'Doanh số tháng', progress: 90 },
      ],
      criticalIssues: [
        { title: 'Chi phí vận hành', progress: 83 },
      ],
    },
  };

  const filteredKpiList = useMemo(() => {
    return kpiDataList.filter((kpi) => {
      const matchesSearchTerm = kpi.title.toLowerCase().includes(searchTerm.toLowerCase())
        || kpi.description.toLowerCase().includes(searchTerm.toLowerCase())
        || kpi.responsible.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Tất cả' || kpi.category === selectedCategory;
      const matchesFrequency = selectedFrequency === 'Tất cả' || kpi.frequency === selectedFrequency;
      return matchesSearchTerm && matchesCategory && matchesFrequency;
    });
  }, [searchTerm, selectedCategory, selectedFrequency, kpiDataList]);

  const summaryData = [
    {
      title: 'Tổng KPI',
      value: 6,
      icon: <Target className="h-5 w-5 text-blue-600" />,
      iconBg: 'bg-blue-100',
    },
    {
      title: 'Đạt mục tiêu',
      value: 0,
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
      iconBg: 'bg-green-100',
    },
    {
      title: 'Cảnh báo',
      value: 0,
      icon: <AlertTriangle className="h-5 w-5 text-orange-600" />,
      iconBg: 'bg-orange-100',
    },
    {
      title: 'Chưa đạt',
      value: 0,
      icon: <XCircle className="h-5 w-5 text-red-600" />,
      iconBg: 'bg-red-100',
    },
  ];

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Quản lý KPI</h2>
          <p className="text-slate-600">Theo dõi và quản lý các chỉ số hiệu quả quan trọng</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100">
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
          <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25">
            <Plus className="w-4 h-4 mr-2" />
            Thêm KPI
          </Button>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-sm border-b border-slate-200/60 px-6">
        <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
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

      <Tabs value={activeSubTab} className="w-full">
        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kpiDataOverview.map((kpi, index) => (
              <Card key={index} className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpi.categoryBg}`}>
                    {kpi.category}
                  </span>
                  {kpi.icon}
                </CardHeader>
                <CardContent className="space-y-2">
                  <CardTitle className="text-lg font-semibold text-slate-900">{kpi.title}</CardTitle>
                  <p className="text-3xl font-bold text-slate-900">{kpi.value}</p>
                  <p className="text-sm text-slate-600">
                    Mục tiêu:
                    {kpi.target}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Progress value={kpi.progress} className="h-2 flex-1" />
                    <span className="text-sm font-medium text-slate-700">
                      {kpi.progress}
                      %
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {summaryData.map((item, index) => (
              <Card key={index} className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardContent className="flex items-center space-x-4 p-6">
                  <div className={`p-3 rounded-full ${item.iconBg}`}>{item.icon}</div>
                  <div>
                    <p className="text-sm text-slate-600">{item.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{item.value}</p>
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
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2">
                  <span>{selectedCategory}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedCategory('Tất cả')}>Tất cả</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedCategory('Kinh doanh')}>Kinh doanh</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedCategory('Marketing')}>Marketing</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedCategory('Vận hành')}>Vận hành</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedCategory('Tài chính')}>Tài chính</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2">
                  <span>{selectedFrequency}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedFrequency('Tất cả')}>Tất cả</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFrequency('Hàng tháng')}>Hàng tháng</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFrequency('Hàng quý')}>Hàng quý</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedFrequency('Hàng năm')}>Hàng năm</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-4">
            {filteredKpiList.map((kpi, index) => (
              <Card key={index} className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg font-semibold text-slate-900">{kpi.title}</CardTitle>
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpi.categoryBg}`}>
                        {kpi.category}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {kpi.frequency}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {kpi.trendIcon}
                      <span className="text-sm font-medium text-slate-700">
                        {kpi.progress}
                        %
                      </span>
                      <Progress value={kpi.progress} className="h-2 w-20" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{kpi.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-700">
                    <p>
                      <span className="font-semibold">Hiện tại:</span>
                      {' '}
                      {kpi.current}
                    </p>
                    <p>
                      <span className="font-semibold">Mục tiêu:</span>
                      {' '}
                      {kpi.target}
                    </p>
                    <p>
                      <span className="font-semibold">Người phụ trách:</span>
                      {' '}
                      {kpi.responsible}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="history">
          <div className="space-y-4">
            {kpiHistoryData.map((kpiGroup, groupIndex) => (
              <Card key={groupIndex} className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg font-semibold text-slate-900">{kpiGroup.title}</CardTitle>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${kpiGroup.category === 'Kinh doanh' ? 'bg-blue-100 text-blue-800' : kpiGroup.category === 'Marketing' ? 'bg-green-100 text-green-800' : kpiGroup.category === 'Vận hành' ? 'bg-purple-100 text-purple-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {kpiGroup.category}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {kpiGroup.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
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
                            <p className="text-xs text-slate-500">{item.date}</p>
                            <p className="text-xs text-slate-500">{item.responsible}</p>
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
                <CardTitle className="text-lg font-semibold text-slate-900">Tổng quan hiệu suất</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {kpiReportData.performanceOverview.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">{item.label}</p>
                    <p className={`text-lg font-bold ${item.color}`}>{item.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-900">Hiệu suất theo danh mục</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {kpiReportData.performanceByCategory.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${item.categoryBg}`}>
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
              <CardTitle className="text-lg font-semibold text-slate-900">Phân tích chi tiết</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-green-600 mb-2">Top Performers</h3>
                {kpiReportData.detailedAnalysis.topPerformers.length > 0
                  ? (
                      <div className="space-y-2">
                        {kpiReportData.detailedAnalysis.topPerformers.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <p className="text-sm text-slate-700">{item.title}</p>
                            <span className="text-sm font-medium text-slate-700">
                              {item.progress}
                              %
                            </span>
                          </div>
                        ))}
                      </div>
                    )
                  : (
                      <p className="text-sm text-slate-600">Không có dữ liệu.</p>
                    )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-orange-600 mb-2">Needs Attention</h3>
                {kpiReportData.detailedAnalysis.needsAttention.length > 0
                  ? (
                      <div className="space-y-2">
                        {kpiReportData.detailedAnalysis.needsAttention.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <p className="text-sm text-slate-700">{item.title}</p>
                            <span className="text-sm font-medium text-slate-700">
                              {item.progress}
                              %
                            </span>
                          </div>
                        ))}
                      </div>
                    )
                  : (
                      <p className="text-sm text-slate-600">Không có dữ liệu.</p>
                    )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-red-600 mb-2">Critical Issues</h3>
                {kpiReportData.detailedAnalysis.criticalIssues.length > 0
                  ? (
                      <div className="space-y-2">
                        {kpiReportData.detailedAnalysis.criticalIssues.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <p className="text-sm text-slate-700">{item.title}</p>
                            <span className="text-sm font-medium text-slate-700">
                              {item.progress}
                              %
                            </span>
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
  );
}
