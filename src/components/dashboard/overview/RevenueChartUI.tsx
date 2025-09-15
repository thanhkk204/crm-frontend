/* eslint-disable react/no-unstable-default-props */
'use client';

import type {
  ChartDataPoint,
  RevenueChartSummaryData,
} from './hooks/useRevenueChart';
import type { ChartPeriod } from '@/generated/graphql';
import React from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import EnhancedSummaryCards from '@/components/design/enhanced-summary-card';
import TextWithIcon from '@/components/design/text-with-icon';
import { CustomRangeDialog } from './custom-range-dialog';

export type RevenueChartUIProps = {
  activeFilter?: ChartPeriod;
  customDateRangeLabel?: string;
  isDialogOpen?: boolean;
  setIsDialogOpen?: (open: boolean) => void;
  chartData?: ChartDataPoint[];
  summaryData?: RevenueChartSummaryData | null;
  loading?: boolean;
  selectPeriod?: (period: ChartPeriod) => void;
  selectCustomDate?: (from: Date, to: Date) => void;
  isCustomDateRange?: boolean;
};

export const RevenueChartUI: React.FC<RevenueChartUIProps> = ({
  isDialogOpen = false,
  setIsDialogOpen = () => { },
  chartData,
  summaryData,
  loading,
  selectCustomDate = () => { },
}) => (
  <div className="lg:col-span-2 bg-gradient-to-br from-white via-blue-50/30 to-blue-100/20 p-8 rounded-2xl shadow-xl border border-blue-100/60 backdrop-blur-sm mb-8">
    <div className="flex items-center justify-between">
      <TextWithIcon
        icon="IconTrendingUp"
        title="Doanh thu theo ngày"
        description="Theo dõi xu hướng tăng trưởng • Cập nhật realtime"
        classNameTitle="tracking-tight font-black text-2xl font-bold"
        rounded="lg"
        classNameIcon="p-3 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg text-white"
        iconProps={{ size: 24 }}
        className="mb-4"
        headingLevel="h2"
      />

      {/* <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <Button
          variant={activeFilter === ChartPeriod.THIS_MONTH ? 'default' : 'outline'}
          onClick={() => selectPeriod(ChartPeriod.THIS_MONTH)}
          className={`${activeFilter === ChartPeriod.THIS_MONTH ? 'bg-blue-600 text-white shadow-[0_8px_20px_-6px_rgba(59,130,246,0.6)] hover:bg-blue-600/90 border-transparent' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'} rounded-full px-4 py-2 text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50`}
        >
          Tháng này
        </Button>
        <Button
          variant={activeFilter === ChartPeriod.LAST_6_MONTHS ? 'default' : 'outline'}
          onClick={() => selectPeriod(ChartPeriod.LAST_6_MONTHS)}
          className={`${activeFilter === ChartPeriod.LAST_6_MONTHS ? 'bg-blue-600 text-white shadow-[0_8px_20px_-6px_rgba(59,130,246,0.6)] hover:bg-blue-600/90 border-transparent' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'} rounded-full px-4 py-2 text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50`}
        >
          <span className="block truncate max-w-[180px]">
            {activeFilter === ChartPeriod.LAST_6_MONTHS && customDateRangeLabel ? customDateRangeLabel : '6 tháng'}
          </span>
        </Button>
        <Button
          variant={activeFilter === ChartPeriod.LAST_12_MONTHS ? 'default' : 'outline'}
          onClick={() => selectPeriod(ChartPeriod.LAST_12_MONTHS)}
          className={`${activeFilter === ChartPeriod.LAST_12_MONTHS ? 'bg-blue-600 text-white shadow-[0_8px_20px_-6px_rgba(59,130,246,0.6)] hover:bg-blue-600/90 border-transparent' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'} rounded-full px-4 py-2 text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50`}
        >
          <span className="block truncate max-w-[180px]">
            {activeFilter === ChartPeriod.LAST_12_MONTHS && customDateRangeLabel ? customDateRangeLabel : '12 tháng'}
          </span>
        </Button>
        <Button
          variant={isCustomDateRange ? 'default' : 'outline'}
          onClick={() => setIsDialogOpen(true)}
          className={`${isCustomDateRange ? 'bg-blue-600 text-white shadow-[0_8px_20px_-6px_rgba(59,130,246,0.6)] hover:bg-blue-600/90 border-transparent' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'} rounded-full px-4 py-2 text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50`}
        >
          <span className="block truncate max-w-[180px]">
            {isCustomDateRange && customDateRangeLabel ? customDateRangeLabel : 'Tùy chỉnh'}
          </span>
        </Button>
      </div> */}
    </div>

    <div className="grid grid-cols-3 gap-6 mb-8">
      <EnhancedSummaryCards
        cardType="revenue"
        value={summaryData?.thisMonthRevenue?.toLocaleString('vi-VN') || '0'}
        growth={
          summaryData?.revenueGrowthPct !== undefined
            ? `${summaryData.revenueGrowthPct}%`
            : '+0%'
        }
        growthDirection={
          (summaryData?.revenueGrowthPct ?? 0) >= 0
            ? 'up'
            : 'down'
        }
        isLoading={loading}
      />
      <EnhancedSummaryCards
        cardType="target"
        value={summaryData?.thisMonthKpiTarget?.toLocaleString('vi-VN') || '0'}
        completion={
          summaryData?.kpiProgress !== undefined
            ? `${summaryData.kpiProgress}% hoàn thành`
            : '0% hoàn thành'
        }
        isLoading={loading}
      />
      <EnhancedSummaryCards
        cardType="growth"
        value={
          summaryData?.avgGrowthPct !== undefined
            ? `${summaryData.avgGrowthPct}%`
            : '+0%'
        }
        subtitle="Tăng trưởng trung bình"
        isLoading={loading}
      />
    </div>

    <div className="relative">
      <div className="h-80 bg-gradient-to-br from-white via-blue-50/20 to-blue-100/30 rounded-xl p-6 border border-blue-100/40 shadow-inner">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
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
              dataKey="date"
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
              tickFormatter={value =>
                `${Number(value).toLocaleString('vi-VN')}`}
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
              formatter={(value: number, name: string) => {
                const formattedValue = Number(value).toLocaleString('vi-VN');
                if (name === 'revenue') {
                  return [
                    <div key="tooltip-content" className="space-y-1">
                      <div>
                        <span className="text-[#151D48] text-[16px] font-semibold">{`${formattedValue} VND`}</span>
                        <span className="block font-medium text-blue-600">
                          💰 Doanh thu
                        </span>
                      </div>
                      <div className="pt-1 border-t border-gray-200">
                        <span className="text-[14px] font-medium text-green-600">
                          🎯 KPI:
                          <br />
                          {`${summaryData?.thisMonthKpiTarget?.toLocaleString('vi-VN') || '0'} VND`}
                        </span>
                      </div>
                    </div>,
                    null,
                  ];
                }
                return null;
              }}
              labelFormatter={label => `📅 ${label}`}
            />
            <Line
              type="monotone"
              dataKey={() => summaryData?.thisMonthKpiTarget || 0}
              stroke="#10b981"
              strokeWidth={3}
              strokeDasharray="8 4"
              dot={false}
              activeDot={{
                r: 6,
                fill: '#10b981',
                stroke: '#fff',
                strokeWidth: 2,
              }}
              name="KPI"
              isAnimationActive={false}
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
        <div className="absolute bottom-4 left-6 flex items-center space-x-6 bg-white/90 px-4 py-2 rounded-full shadow-md backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded" />
            <span className="text-xs font-semibold text-gray-700">
              Doanh thu
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div
              className="w-6 h-0.5 bg-green-500 rounded"
              style={{
                borderStyle: 'dashed',
                borderTop: '2px dashed #10b981',
                backgroundColor: 'transparent',
              }}
            />
            <span className="text-xs font-semibold text-gray-700">KPI</span>
          </div>
        </div>
      </div>
    </div>
    <CustomRangeDialog
      open={isDialogOpen}
      onOpenChangeAction={setIsDialogOpen}
      onApplyAction={(range) => {
        if (range.from && range.to) {
          selectCustomDate(range.from, range.to);
        }
      }}
    />
  </div>
);
