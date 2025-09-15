'use client';

import { DollarSign, Download, RefreshCw, Star, Users } from 'lucide-react';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';

export default function CustomerReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Báo cáo Khách hàng
          </h2>
          <p className="text-slate-600">
            Phân tích hành vi và giá trị khách hàng
          </p>
        </div>
        <Button
          variant="outline"
          className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent"
        >
          <Download className="w-4 h-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      {/* Enhanced Customer Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Tổng KH</p>
                <p className="text-3xl font-bold text-blue-600">486</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">KH VIP</p>
                <p className="text-3xl font-bold text-purple-600">23</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg shadow-purple-500/25">
                <Star className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-xl hover:shadow-green-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">GTB/KH</p>
                <p className="text-3xl font-bold text-green-600">5.200.000 đ</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg shadow-green-500/25">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-xl hover:shadow-orange-500/15 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">
                  Tần suất mua
                </p>
                <p className="text-3xl font-bold text-orange-600">2.3</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25">
                <RefreshCw className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Customer Segments and Purchase Frequency */}
      <div className="grid grid-cols-2 gap-8">
        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Phân khúc khách hàng
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">VIP</p>
                  <p className="text-sm text-slate-600">23 khách (5%)</p>
                </div>
                <p className="font-bold text-green-600 text-lg">
                  180.000.000 đ
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">Doanh nghiệp</p>
                  <p className="text-sm text-slate-600">156 khách (32%)</p>
                </div>
                <p className="font-bold text-green-600 text-lg">
                  850.000.000 đ
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">Cá nhân</p>
                  <p className="text-sm text-slate-600">307 khách (63%)</p>
                </div>
                <p className="font-bold text-green-600 text-lg">
                  420.000.000 đ
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Tần suất mua hàng
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">1 lần</p>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-900">298</span>
                    <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                      (61%)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: '61%' }}
                  >
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">2-5 lần</p>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-900">152</span>
                    <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                      (31%)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out delay-200"
                    style={{ width: '31%' }}
                  >
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{'>5 lần'}</p>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-900">36</span>
                    <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                      (8%)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out delay-400"
                    style={{ width: '8%' }}
                  >
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
