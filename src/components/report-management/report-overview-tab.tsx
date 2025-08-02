'use client';

import { Card, CardContent } from '@/components/shadcn-ui/card';
import { AlertTriangle, BarChart3, DollarSign, MessageCircle, Settings, ShoppingCart, Target, TrendingUp, Users } from 'lucide-react';
import RecentReports from './report-recent-reports';

export default function OverviewReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tổng doanh số</p>
                <p className="text-3xl font-bold text-green-600">450.000.000 đ</p>
                <p className="text-sm text-slate-500">+12% so với tuần trước</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Số đơn bán</p>
                <p className="text-3xl font-bold text-blue-600">125</p>
                <p className="text-sm text-green-600">+12% so với tuần trước</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tỷ lệ chốt TB</p>
                <p className="text-3xl font-bold text-purple-600">49%</p>
                <p className="text-sm text-slate-500">+5% so với tuần trước</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">GTB đơn hàng</p>
                <p className="text-3xl font-bold text-orange-600">3.600.000 đ</p>
                <p className="text-sm text-red-600">-2% so với tuần trước</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Report Categories */}
      <div className="grid grid-cols-3 gap-6">
        {[
          {
            title: 'Báo cáo Doanh số',
            desc: 'Theo dõi doanh thu và hiệu quả bán hàng',
            icon: BarChart3,
            color: 'blue',
          },
          {
            title: 'Hiệu suất Sales',
            desc: 'Đánh giá hiệu quả bán hàng của từng sales',
            icon: Users,
            color: 'green',
          },
          { title: 'Quy trình Bán hàng', desc: 'Phân tích funnel chuyển đổi', icon: TrendingUp, color: 'purple' },
          { title: 'Nguồn Lead', desc: 'Hiệu quả các kênh marketing', icon: MessageCircle, color: 'yellow' },
          {
            title: 'Tỷ lệ Hủy đơn',
            desc: 'Phân tích đơn hàng bị hủy và nguyên nhân',
            icon: AlertTriangle,
            color: 'red',
          },
          { title: 'Báo cáo Tùy chỉnh', desc: 'Tạo và lưu báo cáo riêng', icon: Settings, color: 'gray' },
        ].map((category, index) => (
          <Card
            key={index}
            className={`border-0 shadow-lg shadow-${category.color}-500/10 bg-gradient-to-br from-white to-${category.color}-50/30 hover:shadow-xl hover:shadow-${category.color}-500/15 transition-all duration-300 cursor-pointer group`}
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 bg-gradient-to-br from-${category.color}-500 to-${category.color}-600 rounded-xl shadow-lg shadow-${category.color}-500/25 group-hover:scale-110 transition-transform duration-200`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{category.title}</h3>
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
