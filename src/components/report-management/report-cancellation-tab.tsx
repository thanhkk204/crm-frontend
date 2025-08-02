'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { AlertTriangle, DollarSign, Download, TrendingDown, Users } from 'lucide-react';

export default function CancellationReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Tỷ lệ Hủy đơn</h2>
          <p className="text-slate-600">Phân tích các đơn hàng bị hủy và nguyên nhân</p>
        </div>
        <Button variant="outline" className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent">
          <Download className="w-4 h-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      {/* Enhanced Cancellation Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Đơn hủy</p>
                <p className="text-3xl font-bold text-red-600">12</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tỷ lệ hủy</p>
                <p className="text-3xl font-bold text-red-600">8.7%</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30 hover:shadow-xl hover:shadow-red-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Giá trị mất</p>
                <p className="text-3xl font-bold text-red-600">45.000.000 đ</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg shadow-red-500/25">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-slate-500/10 bg-gradient-to-br from-white to-slate-50/30 hover:shadow-xl hover:shadow-slate-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Lý do chính</p>
                <p className="text-lg font-bold text-slate-900">Khách hủy</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl shadow-lg shadow-slate-500/25">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Cancellation Reasons */}
      <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900">Phân tích lý do hủy đơn</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            { reason: 'Khách hủy', count: 7, percentage: 58, color: 'bg-red-500' },
            { reason: 'Sai hợp đồng', count: 3, percentage: 25, color: 'bg-yellow-500' },
            { reason: 'Chưa thanh toán', count: 2, percentage: 17, color: 'bg-blue-500' },
          ].map((item, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 ${item.color} rounded-full shadow-sm`}></div>
                  <span className="font-medium text-slate-900">{item.reason}</span>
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
                  style={{ width: `${item.percentage}%`, animationDelay: `${index * 200}ms` }}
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
