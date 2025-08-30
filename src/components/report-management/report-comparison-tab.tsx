/* eslint-disable react/no-array-index-key */
'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  DollarSign,
  Download,
  Plus,
  Share2,
  ShoppingCart,
  Target,
  Users,
} from 'lucide-react';

export default function ComparisonReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              So sánh thời gian
            </h2>
          </div>
          <p className="text-slate-600">
            So sánh hiệu suất giữa các kỳ khác nhau
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25">
          <Plus className="w-4 h-4 mr-2" />
          Tạo so sánh mới
        </Button>
      </div>

      {/* Enhanced Time Period Selectors */}
      <div className="flex items-center space-x-6 p-4 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-xl border border-slate-200">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold text-slate-700">Kỳ 1:</span>
          <Select defaultValue="thismonth">
            <SelectTrigger className="w-40 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="thismonth">Tháng này</SelectItem>
              <SelectItem value="lastmonth">Tháng trước</SelectItem>
              <SelectItem value="thisweek">Tuần này</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-center">
          <span className="text-slate-500 font-medium bg-white px-3 py-1 rounded-full border border-slate-200">
            vs
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold text-slate-700">Kỳ 2:</span>
          <Select defaultValue="lastmonth">
            <SelectTrigger className="w-40 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lastmonth">Tháng trước</SelectItem>
              <SelectItem value="thismonth">Tháng này</SelectItem>
              <SelectItem value="lastweek">Tuần trước</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Enhanced Comparison Period */}
      <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900 text-lg">
                Tháng này vs Tháng trước
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                1/6/2025 - 7/6/2025 vs 1/5/2025 - 7/5/2025
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-200 hover:bg-white bg-transparent"
              >
                <Download className="w-4 h-4 mr-2" />
                Excel
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-200 hover:bg-white bg-transparent"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Chia sẻ
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Comparison Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {[
          {
            title: 'Doanh Thu',
            current: '450.000.000 đ',
            previous: '380.000.000 đ',
            change: '+18.4%',
            positive: true,
            icon: DollarSign,
            color: 'green',
          },
          {
            title: 'Đơn Hàng',
            current: '125',
            previous: '108',
            change: '+15.7%',
            positive: true,
            icon: ShoppingCart,
            color: 'blue',
          },
          {
            title: 'Leads',
            current: '450',
            previous: '420',
            change: '+7.1%',
            positive: true,
            icon: Users,
            color: 'purple',
          },
          {
            title: 'Tỷ Lệ Chuyển Đổi',
            current: '27.8%',
            previous: '25.7%',
            change: '+8.2%',
            positive: true,
            icon: Target,
            color: 'orange',
          },
        ].map((metric, index) => (
          <Card
            key={index}
            className={`border-0 shadow-lg shadow-${metric.color}-500/10 bg-gradient-to-br from-white to-${metric.color}-50/30 hover:shadow-xl hover:shadow-${metric.color}-500/15 transition-all duration-300`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-600">
                  {metric.title}
                </span>
                <div
                  className={`p-2 bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 rounded-lg shadow-sm`}
                >
                  <metric.icon className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500">Tháng này:</p>
                  <p className="text-xl font-bold text-slate-900">
                    {metric.current}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Tháng trước:</p>
                  <p className="text-lg font-semibold text-slate-700">
                    {metric.previous}
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  {metric.positive
                    ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      )
                    : (
                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                      )}
                  <span
                    className={`text-sm font-semibold ${metric.positive ? 'text-green-600' : 'text-red-500'}`}
                  >
                    {metric.change}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enhanced AI Analysis Section */}
      <Card className="border-0 shadow-xl shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg">
                  AI Phân tích so sánh
                </h3>
                <p className="text-sm text-slate-600">
                  Insights thông minh từ dữ liệu so sánh
                </p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/25">
              Xem phân tích
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
