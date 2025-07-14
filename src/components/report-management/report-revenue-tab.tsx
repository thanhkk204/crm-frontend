'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import BadgeStatus from '@/components/ui/badge-status';
import { ArrowDownRight, ArrowUpRight, BarChart3, Calendar, CheckCircle, DollarSign, Download, Eye, Filter, ShoppingCart } from 'lucide-react';

export default function RevenueReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Doanh số</h2>
          <p className="text-slate-600">Theo dõi doanh thu và hiệu quả bán hàng</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="week">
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
            <Filter className="w-4 h-4 mr-2" />
            Lọc
          </Button>
          <Button variant="outline" className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent">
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
        <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tổng doanh số</p>
                <p className="text-3xl font-bold text-green-600">450.000.000 đ</p>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">+15.2%</span>
                </div>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25 group-hover:scale-110 transition-transform duration-200">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Số đơn bán</p>
                <p className="text-3xl font-bold text-blue-600">125</p>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">+8.3%</span>
                </div>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-200">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">GTB đơn hàng</p>
                <p className="text-3xl font-bold text-purple-600">3.600.000 đ</p>
                <div className="flex items-center space-x-1">
                  <ArrowDownRight className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium text-red-500">-2.1%</span>
                </div>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-200">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tỷ lệ thanh toán</p>
                <p className="text-3xl font-bold text-orange-600">75%</p>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">+3.2%</span>
                </div>
              </div>
              <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25 group-hover:scale-110 transition-transform duration-200">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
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
              { label: 'Đã thanh toán', count: 75, percentage: 60, color: 'bg-green-500' },
              { label: 'Chưa thanh toán', count: 30, percentage: 24, color: 'bg-yellow-500' },
              { label: 'Chờ hợp đồng', count: 15, percentage: 12, color: 'bg-blue-500' },
              { label: 'Đang soạn HĐ', count: 3, percentage: 2, color: 'bg-purple-500' },
              { label: 'Đã hủy', count: 2, percentage: 2, color: 'bg-red-500' },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${item.color} rounded-full shadow-sm`}></div>
                    <span className="font-medium text-slate-900">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-900">{item.count}</span>
                    <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                      (
                      {item.percentage}
                      %)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`${item.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${item.percentage}%`, animationDelay: `${index * 200}ms` }}
                  >
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">Xu hướng doanh số 7 ngày</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-xl border border-slate-200">
              <div className="text-center space-y-2">
                <BarChart3 className="w-12 h-12 text-slate-400 mx-auto" />
                <p className="text-slate-500 font-medium">Biểu đồ xu hướng doanh số</p>
                <p className="text-sm text-slate-400">Dữ liệu sẽ được hiển thị tại đây</p>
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
              <CardTitle className="text-lg font-semibold text-slate-900">Chi tiết doanh số theo ngày</CardTitle>
              <p className="text-sm text-slate-600 mt-1">Thống kê chi tiết theo từng ngày trong tuần</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="border-slate-200 bg-transparent">
                <Calendar className="w-4 h-4 mr-2" />
                Chọn ngày
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Ngày</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Doanh số</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Số đơn</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">GTB</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Tỷ lệ TT</th>
                  <th className="text-left py-4 px-4 font-semibold text-slate-700">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 font-medium text-slate-900">1/6/2025</td>
                  <td className="py-4 px-4 font-bold text-green-600">65.000.000 đ</td>
                  <td className="py-4 px-4 text-slate-900">18</td>
                  <td className="py-4 px-4 text-slate-900">3.611.111 đ</td>
                  <td className="py-4 px-4">
                    <BadgeStatus className="bg-green-100 text-green-700 border-green-200">
                      72%
                    </BadgeStatus>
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
