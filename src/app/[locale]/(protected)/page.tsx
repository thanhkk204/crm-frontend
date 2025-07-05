/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/no-array-index-key */
'use client';
import type { MetricCardProps } from '@/components/design/metric-card';
import { SelectField } from '@/components/custom-fields/select-field';
import ComparisonPanel from '@/components/design/comparison-panel';
import EnhancedSummaryCards from '@/components/design/enhanced-summary-card';
import IconWapper from '@/components/design/icon-wapper';
import ImportantTasks from '@/components/design/important-tasks';
import MetricCards from '@/components/design/metric-card';
import TextTitle from '@/components/design/text-title';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import UpcomingSchedule from '@/components/design/upcoming-schedule';
import { ColorStyleType } from '@/types/color-style';
import { cn } from '@/utils/cn';
import { IconBrain, IconCalendar, IconChartLine, IconChevronDown, IconCircleFilled, IconMail, IconPhone, IconTarget, IconTrendingUp, IconUsers } from '@tabler/icons-react';
import { ChartColumn } from 'lucide-react';
import { useState } from 'react';
import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type MetricCardsItemsItem = {
  lastMonth?: number;
} & Pick<MetricCardProps, 'icon' | 'title' | 'revenue' | 'kpi' | 'color'>;

const metricCardsItems: MetricCardsItemsItem[] = [
  { title: 'Doanh thu', icon: 'IconTrendingUp', revenue: 2800000, kpi: 85, color: 'blue', lastMonth: 20000 },
  { title: 'Số lượng leads', icon: 'IconUsers', revenue: 2800000, kpi: 85, color: 'purple', lastMonth: 20000 },
  { title: 'Tỷ lệ chuyển đổi', icon: 'IconPercentage', revenue: 2800000, kpi: 92, color: 'orange', lastMonth: 20000 },
  { title: 'Số lượng công việc', icon: 'IconTarget', revenue: 2800000, kpi: 92, color: 'green', lastMonth: 20000 },
];

// Sample data for different periods
const revenueDataThisMonth = [
  { month: '01/07', revenue: 0.12, target: 0.15 },
  { month: '02/07', revenue: 0.18, target: 0.15 },
  { month: '03/07', revenue: 0.14, target: 0.15 },
  { month: '04/07', revenue: 0.16, target: 0.15 },
  { month: '05/07', revenue: 0.21, target: 0.15 },
  { month: '06/07', revenue: 0.19, target: 0.15 },
  { month: '07/07', revenue: 0.23, target: 0.15 },
  { month: '08/07', revenue: 0.17, target: 0.15 },
  { month: '09/07', revenue: 0.25, target: 0.15 },
  { month: '10/07', revenue: 0.22, target: 0.15 },
  { month: '11/07', revenue: 0.20, target: 0.15 },
  { month: '12/07', revenue: 0.24, target: 0.15 },
  { month: '13/07', revenue: 0.18, target: 0.15 },
  { month: '14/07', revenue: 0.26, target: 0.15 },
  { month: '15/07', revenue: 0.28, target: 0.15 },
  { month: '16/07', revenue: 0.22, target: 0.15 },
  { month: '17/07', revenue: 0.19, target: 0.15 },
  { month: '18/07', revenue: 0.31, target: 0.15 },
  { month: '19/07', revenue: 0.27, target: 0.15 },
  { month: '20/07', revenue: 0.24, target: 0.15 },
  { month: '21/07', revenue: 0.29, target: 0.15 },
  { month: '22/07', revenue: 0.25, target: 0.15 },
  { month: '23/07', revenue: 0.33, target: 0.15 },
  { month: '24/07', revenue: 0.28, target: 0.15 },
  { month: '25/07', revenue: 0.30, target: 0.15 },
  { month: '26/07', revenue: 0.27, target: 0.15 },
  { month: '27/07', revenue: 0.32, target: 0.15 },
  { month: '28/07', revenue: 0.29, target: 0.15 },
  { month: '29/07', revenue: 0.35, target: 0.15 },
  { month: '30/07', revenue: 0.31, target: 0.15 },
];

const revenueData6Months = [
  { month: 'T1', revenue: 2.8, target: 3.0 },
  { month: 'T2', revenue: 3.2, target: 3.5 },
  { month: 'T3', revenue: 2.9, target: 3.2 },
  { month: 'T4', revenue: 3.8, target: 4.0 },
  { month: 'T5', revenue: 4.2, target: 4.2 },
  { month: 'T6', revenue: 3.9, target: 4.1 },
];

// Get current data based on selected period
const getCurrentRevenueData = () => {
  switch ('thismonth') {
    case 'thismonth':
      return revenueDataThisMonth;
    default:
      return revenueData6Months;
  }
};

const revenueData = getCurrentRevenueData();

// Important tasks data (max 4)
const importantTasks = [
  {
    id: 1,
    title: 'Gọi lại khách hàng ABC Corp',
    deadline: 'Hôm nay, 15:00',
    priority: 'urgent',
    priorityText: 'Khẩn cấp',
    color: ColorStyleType.RED,
  },
  {
    id: 2,
    title: 'Hoàn thiện báo giá dự án XYZ',
    deadline: 'Ngày mai, 09:00',
    priority: 'high',
    priorityText: 'Cao',
    color: ColorStyleType.ORANGE,
  },
  {
    id: 3,
    title: 'Cập nhật thông tin lead mới',
    deadline: '05/07/2025',
    priority: 'medium',
    priorityText: 'Trung bình',
    color: ColorStyleType.YELLOW,
  },
  {
    id: 4,
    title: 'Tổng kết báo cáo tháng 6',
    deadline: '04/07/2025',
    priority: 'medium',
    priorityText: 'Trung bình',
    color: ColorStyleType.BLUE,
  },
];

// Today's schedule data (max 4)
const todaySchedule = [
  {
    id: 1,
    title: 'Họp báo cáo tuần với team',
    time: '10:00 - 11:00',
    location: 'Phòng họp A',
    type: 'meeting',
    color: ColorStyleType.BLUE,
    icon: (
      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Demo sản phẩm cho DEF Company',
    time: '14:30 - 15:30',
    location: 'Online Meeting',
    type: 'demo',
    color: ColorStyleType.GREEN,
    icon: (
      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Cuộc gọi tư vấn khách hàng mới',
    time: '16:00 - 16:30',
    location: 'Số điện thoại',
    type: 'call',
    color: ColorStyleType.PURPLE,
    icon: (
      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Họp review dự án với khách hàng',
    time: '17:30 - 18:00',
    location: 'Zoom Meeting',
    type: 'review',
    color: ColorStyleType.INDIGO,
    icon: (
      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    ),
  },
];

const conversionData = [
  { stage: 'Tiềm năng', count: 254, percentage: 100 },
  { stage: 'Liên hệ', count: 186, percentage: 73.2 },
  { stage: 'Đàm phán', count: 124, percentage: 48.8 },
  { stage: 'Đã xuất', count: 89, percentage: 35.0 },
  { stage: 'Chốt', count: 42, percentage: 16.5 },
];

// Top products data
const topProducts = [
  {
    name: 'CRM Professional',
    revenue: '2.850.000.000',
    units: 45,
    growth: '+18%',
    category: 'Software',
  },
  {
    name: 'Marketing Automation',
    revenue: '1.920.000.000',
    units: 28,
    growth: '+12%',
    category: 'Software',
  },
  {
    name: 'Sales Analytics',
    revenue: '1.480.000.000',
    units: 32,
    growth: '+25%',
    category: 'Analytics',
  },
  {
    name: 'Customer Support Plus',
    revenue: '980.000.000',
    units: 18,
    growth: '-5%',
    category: 'Service',
  },
  {
    name: 'Integration Suite',
    revenue: '720.000.000',
    units: 12,
    growth: '+8%',
    category: 'Integration',
  },
];

const topPerformers = [
  { name: 'Nguyễn Văn A', revenue: '1.250.000.000', deals: 12, conversion: '65%' },
  { name: 'Trần Thị B', revenue: '980.000.000', deals: 9, conversion: '48%' },
  { name: 'Lê Văn C', revenue: '850.000.000', deals: 8, conversion: '42%' },
  { name: 'Phạm Thị D', revenue: '720.000.000', deals: 7, conversion: '35%' },
  { name: 'Hoàng Văn E', revenue: '580.000.000', deals: 5, conversion: '28%' },
];

const comparisonDataPanel = [
  { metric: 'Doanh thu', current: '2.8 tỷ', previous: '2.5 tỷ', change: 12.0, trend: 'up' },
  { metric: 'Leads mới', current: '245', previous: '230', change: 6.5, trend: 'up' },
  { metric: 'Tỷ lệ chuyển đổi', current: '23.5%', previous: '25.1%', change: -6.4, trend: 'down' },
  { metric: 'Đơn hàng', current: '56', previous: '48', change: 16.7, trend: 'up' },
];

export default function Dashboard() {
  const [showComparison, setShowComparison] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  return (
    <TitleWithDescription
      title="Tổng quan"
      description="Theo dõi hiệu suất kinh doanh của bạn"
      className="w-full space-y-6"
    >
      <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-4 [&>*]:w-48">
          <SelectField options={[]} placeholder="Thời gian" />
          <SelectField options={[]} placeholder="Toàn bộ" />
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowComparison(prev => !prev)}
            type="button"
            className={cn('group flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-2.5 py-1 shadow-sm hover:shadow-lg hover:border-emerald-300 active:shadow-md active:scale-[0.98] transition-all duration-200 hover:scale-[1.03] hover:bg-emerald-50/50', showComparison && 'border-emerald-400 bg-emerald-100/70')}
          >
            <div className="w-6 h-6 bg-emerald-500 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 group-active:bg-emerald-700 group-hover:scale-110 group-active:scale-105 transition-all duration-200 shadow-sm group-hover:shadow-md">
              <IconChartLine className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-emerald-700 group-active:text-emerald-800 transition-colors duration-200">So sánh</span>
          </button>

          <div
            className="relative"
            onClick={() => {
              setShowAIInsights(prev => !prev);
            }}
          >
            {/* Badge */}
            <div className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-semibold px-1.5 py-0.5 rounded-md z-10 shadow-sm group-hover:bg-red-600 group-active:bg-red-700 transition-all duration-200 group-hover:shadow-md group-active:scale-95">
              4 gợi ý
            </div>

            <button
              type="button"
              className={cn('group flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-2.5 py-1 shadow-sm hover:shadow-lg hover:border-purple-300 active:shadow-md active:scale-[0.98] transition-all duration-200 hover:scale-[1.03] hover:bg-purple-50/50', showAIInsights && 'border-purple-400 bg-purple-100/70')}
            >
              <div
                className={cn('w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center group-hover:bg-purple-600 group-hover:scale-110 group-active:scale-105 transition-all duration-200 shadow-sm group-hover:shadow-md', showAIInsights && 'bg-purple-700')}
              >
                <IconBrain className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className={cn('text-sm font-medium text-gray-700 group-hover:text-purple-700 transition-colors duration-200', showAIInsights && 'text-purple-800')}>AI Phân tích thông minh</span>
                <div className={cn('flex items-center gap-1 text-xs text-gray-500 group-hover:text-purple-600 transition-colors duration-200', showAIInsights && 'text-purple-700')}>
                  <IconCircleFilled className="w-2 h-2 fill-green-500 text-green-500 group-hover:animate-pulse group-active:fill-green-600 group-active:text-green-600" />
                  <span>Live</span>
                  <span>•</span>
                  <span>25 leads • 3 quá hạn • 18.5% conversion</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
      {showComparison && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-5">
          <div className="flex items-center gap-4 justify-between">
            <TextWithIcon
              title="So sánh hiệu suất"
              icon="IconTrendingUp"
              classNameTitle="text-sm"
            />
            <SelectField options={[]} placeholder="Chọn năm" classWapper="w-[150px]" />
          </div>
          <div className="grid grid-cols-4 gap-4 w-full">
            {comparisonDataPanel.map((item, index) => {
              return (
                <ComparisonPanel
                  key={index}
                  {...item}
                  title={item?.metric}
                  trend={item?.trend as any}
                />
              );
            })}
          </div>

        </div>
      )}

      {showAIInsights && (
        <div className="mt-8 space-y-3">
          <TextTitle className="text-lg font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent flex items-center gap-2">
            <IconWapper
              icon="IconBrain"
              className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600"
              rounded="lg"
              iconProps={{ className: 'w-6 h-6 text-white animate-pulse' }}
            />
            Gợi ý từ AI
            <div className="inline-flex items-center rounded-full border px-3 py-1 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ml-3 text-xs bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-300 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
              Live AI
            </div>
          </TextTitle>
          <div className="space-y-3 mb-6">
            {/* Leads hot chưa liên hệ */}
            <div className="bg-white border border-red-200 hover:border-red-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-md">
                    <IconPhone size={24} className="text-white" />
                  </div>
                  <div className="flex justify-center mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-bold text-gray-900">Ưu tiên gọi 23 leads hot</h3>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 text-xs animate-pulse">
                      🔥 KHẨN CẤP
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Dựa trên thống kê: 23 leads hot chưa liên hệ (+15% từ tuần trước). Bắt đầu với 5 leads có điểm số cao nhất.</p>
                  <div className="flex items-center gap-3 mb-3">

                    {/* <div className="flex items-center space-x-1 bg-red-100 rounded-full px-2 py-1">
                    <IconTarget className="w-3 h-3 text-red-600" />
                    <span className="text-xs text-red-700 font-bold">23 leads</span>
                  </div> */}
                    <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                      <IconBrain className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-700 font-bold">98% tin cậy</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                      <IconTrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-700 font-bold">Impact cao</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Thời gian dự kiến:
                      <span className="font-medium">2-3 giờ</span>
                    </div>
                    <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md px-3 bg-red-500 hover:bg-red-600 text-white">
                      Bắt đầu gọi
                      <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Khách hàng cần liên hệ lại */}
            <div className="bg-white border border-orange-200 hover:border-orange-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-md">
                    <IconMail size={24} className="text-white" />
                  </div>
                  <div className="flex justify-center mt-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-bold text-gray-900">Follow-up 3 khách hàng quá hạn</h3>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 bg-orange-100 text-orange-700 border-orange-300 text-xs">
                      ⚡ ƯU TIÊN CAO
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Trong 12 khách hàng cần follow-up, có 3 khách đã quá hạn liên hệ. Gửi email cá nhân hóa để duy trì mối quan hệ.</p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center space-x-1 bg-orange-100 rounded-full px-2 py-1">
                      <IconCalendar className="w-3 h-3 text-orange-600" />
                      <span className="text-xs text-orange-700 font-bold">3 quá hạn</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                      <IconBrain className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-700 font-bold">92% tin cậy</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                      <IconUsers className="w-3 h-3 text-blue-600" />
                      <span className="text-xs text-blue-700 font-bold">Giữ chân KH</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Thời gian dự kiến:
                      <span className="font-medium">1 giờ</span>
                    </div>
                    <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md px-3 bg-orange-500 hover:bg-orange-600 text-white">
                      Soạn email
                      <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tỷ lệ chuyển đổi */}
            <div className="bg-white border border-green-200 hover:border-green-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
                    <ChartColumn size={24} className="text-white" />
                  </div>
                  <div className="flex justify-center mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-bold text-gray-900">Tỷ lệ chuyển đổi tăng 18.5%</h3>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 bg-green-100 text-green-700 border-green-300 text-xs">
                      📈 TÍCH CỰC
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Tỷ lệ chuyển đổi tháng này đạt 18.5% (+2.3% so với tháng trước). Tập trung vào các kênh có ROI cao nhất.</p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                      <IconTrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-700 font-bold">+2.3%</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                      <IconBrain className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-700 font-bold">95% tin cậy</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                      <IconTarget className="w-3 h-3 text-blue-600" />
                      <span className="text-xs text-blue-700 font-bold">Trend tốt</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Thời gian dự kiến:
                      <span className="font-medium">30 phút</span>
                    </div>
                    <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-background hover:text-accent-foreground h-9 rounded-md px-3 border-green-300 text-green-600 hover:bg-green-50">
                      Phân tích
                      <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Doanh thu dự kiến */}
            <div className="bg-white border border-blue-200 hover:border-blue-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                      <line x1="12" x2="12" y1="2" y2="22"></line>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <div className="flex justify-center mt-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-bold text-gray-900">Doanh thu dự kiến 2.4M VNĐ</h3>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 bg-blue-100 text-blue-700 border-blue-300 text-xs">
                      💰 TIẾN ĐỘ TỐT
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Đã hoàn thành 85% mục tiêu doanh thu tháng này. Tập trung vào 5 deals lớn nhất để đạt 100% mục tiêu.</p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-blue-600">
                        <line x1="12" x2="12" y1="2" y2="22"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                      </svg>
                      <span className="text-xs text-blue-700 font-bold">85% mục tiêu</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                      <IconBrain className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-700 font-bold">90% tin cậy</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                      <IconTrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-700 font-bold">On track</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Thời gian dự kiến:
                      <span className="font-medium">1 giờ</span>
                    </div>
                    <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-background hover:text-accent-foreground h-9 rounded-md px-3 border-blue-300 text-blue-600 hover:bg-blue-50">
                      Xem báo cáo
                      <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Insights thông minh */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
              <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-600 mr-2">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
                  <path d="M9 18h6"></path>
                  <path d="M10 22h4"></path>
                </svg>
                <h5 className="text-sm font-semibold text-purple-900">Insight thông minh</h5>
              </div>
              <p className="text-sm text-purple-700">Leads từ Facebook Ads có tỷ lệ chuyển đổi cao nhất (24.3%). Nên tăng ngân sách cho kênh này.</p>
            </div>
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-4">
              <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-cyan-600 mr-2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
                <h5 className="text-sm font-semibold text-cyan-900">Hiệu suất team</h5>
              </div>
              <p className="text-sm text-cyan-700">Team đang hoạt động tốt với 92% leads được liên hệ trong 24h. Duy trì nhịp độ này.</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-4 gap-5">
        {metricCardsItems.map((item, index) => {
          const newIndex = `metric-card-${index}`;
          return (
            <MetricCards
              key={newIndex}
              icon={item.icon}
              title={item.title}
              revenue={item.revenue}
              kpi={item.kpi}
              color={item?.color}
              lastMonth={item?.lastMonth}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-white via-blue-50/30 to-blue-100/20 p-8 rounded-2xl shadow-xl border border-blue-100/60 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-8">
            <TextWithIcon
              icon="IconTrendingUp"
              title="Doanh thu theo tháng (năm)"
              description="Theo dõi xu hướng tăng trưởng • Cập nhật realtime"
              classNameTitle="tracking-tight font-black text-2xl font-medium"
              rounded="lg"
              classNameIcon="p-3 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg text-white"
              iconProps={{ size: 24 }}
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {Array.from({ length: 3 }).fill('')?.map((_, index) => {
              const keyEnhanced = `enhanced-${index}`;
              return <EnhancedSummaryCards key={keyEnhanced} />;
            })}
          </div>

          <div className="relative">
            <div className="h-80 bg-gradient-to-br from-white via-blue-50/20 to-blue-100/30 rounded-xl p-6 border border-blue-100/40 shadow-inner">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#93c5fd" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    strokeOpacity={0.5}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    fontSize={12}
                    fontWeight="500"
                    tickLine={false}
                    axisLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={12}
                    fontWeight="500"
                    tickLine={false}
                    axisLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                    tickFormatter={value => `${(Number(value) * 1000000000).toLocaleString('vi-VN')}`}
                    width={120}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                      padding: '12px',
                    }}
                    labelStyle={{
                      color: '#1f2937',
                      fontWeight: '600',
                      fontSize: '14px',
                      marginBottom: '4px',
                    }}
                    formatter={(value, name) => {
                      if (name === 'revenue') {
                        const kpiValue = revenueData[0]?.target || 0.15;
                        return [
                          <div key="tooltip-content" className="space-y-1">
                            <div>
                              <span className="text-[#151D48] text-[16px] font-semibold">
                                {`${(Number(value) * 1000000000).toLocaleString('vi-VN')} VND`}
                              </span>
                              <span className="block font-medium text-blue-600">💰 Doanh thu</span>
                            </div>
                            <div className="pt-1 border-t border-gray-200">
                              <span className="text-[14px] font-medium text-green-600">
                                🎯 KPI:
                                {' '}
                                {`${(kpiValue * 1000000000).toLocaleString('vi-VN')} VND`}
                              </span>
                            </div>
                          </div>,
                          '',
                        ];
                      }
                      return [
                        <span key="value" className="text-[14px] font-medium text-green-600">
                          {`${(Number(value) * 1000000000).toLocaleString('vi-VN')} VND`}
                        </span>,
                        <span key="label" className="font-medium text-green-600">
                          🎯 KPI
                        </span>,
                      ];
                    }}
                    labelFormatter={label => `📅 ${label}`}
                  />
                  {/* KPI Reference Line */}
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#10b981"
                    strokeWidth={3}
                    strokeDasharray="8 4"
                    dot={false}
                    activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                    name="target"
                  />
                  <Bar
                    dataKey="revenue"
                    fill="url(#barGradient)"
                    radius={[4, 4, 0, 0]}
                    stroke="#3b82f6"
                    strokeWidth={1}
                    name="revenue"
                  />
                </ComposedChart>
              </ResponsiveContainer>

              {/* Enhanced Legend */}
              <div className="absolute bottom-4 left-6 flex items-center space-x-6 bg-white/90 px-4 py-2 rounded-full shadow-md backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-xs font-semibold text-gray-700">Doanh thu</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-0.5 bg-green-500 rounded" style={{ borderStyle: 'dashed', borderTop: '2px dashed #10b981', backgroundColor: 'transparent' }}></div>
                  <span className="text-xs font-semibold text-gray-700">KPI</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Tasks & Schedule */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Công việc quan trọng</h3>
            <button type="button" className="text-blue-600 hover:text-blue-700 text-sm font-medium">Xem tất cả</button>
          </div>

          <div className="space-y-3">
            {importantTasks.slice(0, 4).map((task) => {
              return (
                <ImportantTasks
                  key={task?.id}
                  title={task?.title}
                  deadline={task?.deadline}
                  priorityText={task?.priorityText}
                  color={task?.color}
                />
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="text-md font-semibold text-gray-900 mb-3">Lịch quan trọng hôm nay</h4>
            <div className="space-y-3">
              {todaySchedule.slice(0, 4).map(schedule => (
                <UpcomingSchedule
                  key={schedule?.id}
                  icon={schedule?.icon}
                  location={schedule?.location}
                  time={schedule?.time}
                  title={schedule?.title}
                  color={schedule?.color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-6">Phễu chuyển đổi</h3>
          <div className="space-y-4">
            {conversionData.map((stage, index) => {
              const nextStage = conversionData[index + 1];
              const dropoffRate = nextStage ? ((stage.count - nextStage.count) / stage.count * 100).toFixed(1) : '0';

              return (
                <div key={index} className="relative group">
                  {/* Stage info */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${index === 0
                        ? 'bg-blue-600'
                        : index === 1
                          ? 'bg-blue-500'
                          : index === 2
                            ? 'bg-blue-400'
                            : index === 3
                              ? 'bg-blue-300'
                              : 'bg-blue-200'
                      }`}
                      >
                      </div>
                      <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-gray-900">{stage.count}</span>
                      <span className="text-sm text-gray-500">
                        (
                        {stage.percentage}
                        %)
                      </span>
                      {Number.parseFloat(dropoffRate) > 0 && (
                        <span className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded">
                          -
                          {dropoffRate}
                          %
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Funnel visualization */}
                  <div className="relative mb-4">
                    <div
                      className={`h-12 rounded-lg shadow-sm transition-all duration-500 flex items-center justify-between px-4 ${index === 0
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500'
                        : index === 1
                          ? 'bg-gradient-to-r from-blue-500 to-blue-400'
                          : index === 2
                            ? 'bg-gradient-to-r from-blue-400 to-blue-300'
                            : index === 3
                              ? 'bg-gradient-to-r from-blue-300 to-blue-200'
                              : 'bg-gradient-to-r from-blue-200 to-blue-100'
                      } group-hover:shadow-md`}
                      style={{
                        width: `${Math.max(stage.percentage, 20)}%`,
                        marginLeft: `${(100 - Math.max(stage.percentage, 20)) / 2}%`,
                      }}
                    >
                      <span className="text-white text-sm font-semibold">
                        {stage.percentage}
                        %
                      </span>
                      <span className="text-white text-xs">
                        {stage.count}
                        {' '}
                        leads
                      </span>
                    </div>

                    {/* Dropoff indicator */}
                    {index < conversionData.length - 1 && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                        <div className="w-6 h-4 bg-gray-200 rounded-b-full flex items-end justify-center">
                          <div className="w-1 h-2 bg-red-400 rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Conversion rate tooltip */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-0 right-0 bg-gray-900 text-white text-xs p-3 rounded-lg shadow-lg z-10 min-w-48">
                    <div className="space-y-1">
                      <div className="font-semibold">{stage.stage}</div>
                      <div className="flex justify-between">
                        <span>Số lượng:</span>
                        <span className="font-medium">
                          {stage.count}
                          {' '}
                          leads
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tỷ lệ:</span>
                        <span className="font-medium">
                          {stage.percentage}
                          %
                        </span>
                      </div>
                      {nextStage && (
                        <div className="flex justify-between text-red-300">
                          <span>Tỷ lệ rớt:</span>
                          <span className="font-medium">
                            {dropoffRate}
                            %
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-blue-600">
                  {conversionData[conversionData.length - 1]?.count}
                </div>
                <div className="text-xs text-gray-500">Deals thành công</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-600">
                  {conversionData[conversionData.length - 1]?.percentage}
                  %
                </div>
                <div className="text-xs text-gray-500">Tỷ lệ chuyển đổi</div>
              </div>
              <div>
                <div className="text-lg font-bold text-orange-600">
                  {0}
                </div>
                <div className="text-xs text-gray-500">Leads bị mất</div>
              </div>
            </div>
          </div>
        </div>

        {/* Lead Sources Analysis */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
                {/* <User className="w-4 h-4 text-white" /> */}
              </div>
              <h3 className="text-lg font-semibold">Nguồn Leads & Phân tích</h3>
            </div>
            <button type="button" className="text-blue-600 hover:text-blue-700 text-sm font-medium">Chi tiết</button>
          </div>

          {/* Lead Sources Performance */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-blue-900">Facebook Ads</div>
                  <div className="text-sm text-blue-700">245 leads • 24.5%</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">92%</div>
                <div className="text-xs text-green-600">Chất lượng cao</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-green-900">Google Ads</div>
                  <div className="text-sm text-green-700">182 leads • 18.2%</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-900">88%</div>
                <div className="text-xs text-green-600">Ổn định</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.8 2.4L6.4 1L1 6.4l1.4 1.4L7.8 2.4zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.14-7-7 3.14-7 7-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-orange-900">Zalo Business</div>
                  <div className="text-sm text-orange-700">153 leads • 15.3%</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-orange-900">95%</div>
                <div className="text-xs text-orange-600">ROI cao</div>
              </div>
            </div>
          </div>

          {/* Bottleneck Analysis */}
          <div className="border-t pt-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <svg className="w-4 h-4 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              Điểm tắc nghẽn
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm font-medium text-red-900">Thời gian phản hồi leads</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-red-900">3.2 giờ</div>
                  <div className="text-xs text-red-600">+25% so với tháng trước</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium text-yellow-900">Giai đoạn &quot;Đàm phán&quot;</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-yellow-900">124 leads</div>
                  <div className="text-xs text-yellow-600">Tồn đọng 5 ngày</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-blue-900">Phân bổ leads</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-blue-900">67 leads</div>
                  <div className="text-xs text-blue-600">Chưa assign</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-4 pt-4 border-t">
            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="px-3 py-2 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                Phân bổ leads
              </button>
              <button type="button" className="px-3 py-2 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                Tối ưu phản hồi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers and Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Sales Performers */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Top nhân viên kinh doanh</h3>
            <button type="button" className="text-blue-600 hover:text-blue-700 text-sm">Xem báo cáo đầy đủ</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 text-sm font-medium text-gray-600">Nhân viên</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Doanh thu</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Deals</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Tỷ lệ</th>
                </tr>
              </thead>
              <tbody>
                {topPerformers.map((performer, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {performer.name.charAt(0)}
                        </div>
                        <span className="font-medium text-sm">{performer.name}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 font-medium text-sm">{performer.revenue}</td>
                    <td className="text-right py-3 text-sm">{performer.deals}</td>
                    <td className="text-right py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${Number.parseInt(performer.conversion) >= 50
                        ? 'bg-green-100 text-green-800'
                        : Number.parseInt(performer.conversion) >= 30
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                      >
                        {performer.conversion}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Top sản phẩm</h3>
            <button type="button" className="text-blue-600 hover:text-blue-700 text-sm">Xem báo cáo đầy đủ</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 text-sm font-medium text-gray-600">Sản phẩm</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Doanh thu</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Đơn vị</th>
                  <th className="text-right py-2 text-sm font-medium text-gray-600">Tăng trưởng</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                          {product.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-medium text-sm">{product.name}</span>
                          <p className="text-xs text-gray-500">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-right py-3 font-medium text-sm">{product.revenue}</td>
                    <td className="text-right py-3 text-sm">{product.units}</td>
                    <td className="text-right py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.growth.startsWith('+')
                        ? 'bg-green-100 text-green-800'
                        : product.growth.startsWith('-')
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                      >
                        {product.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </TitleWithDescription>
  );
}
