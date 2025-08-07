'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import BadgeStatus from '@/components/ui/badge-status';
import { Download, MessageCircle, Target } from 'lucide-react';

export default function LeadReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Báo cáo Nguồn Lead</h2>
          <p className="text-slate-600">Phân tích hiệu quả các kênh marketing</p>
        </div>
        <Button variant="outline" className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent">
          <Download className="w-4 h-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      {/* Enhanced Lead Sources */}
      <div className="grid grid-cols-3 gap-8">
        <Card className="border-0 shadow-xl shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                </div>
                <CardTitle className="text-lg font-semibold text-slate-900">Zalo</CardTitle>
              </div>
              <BadgeStatus className="bg-blue-600 hover:bg-blue-700 shadow-sm">42% chuyển đổi</BadgeStatus>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Số leads:</span>
              <span className="font-bold text-slate-900">45</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Doanh số:</span>
              <span className="font-bold text-green-600">185.000.000 đ</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: '42%' }}
              >
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-indigo-500/10 bg-gradient-to-br from-white to-indigo-50/30 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 group">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition-colors">
                  <MessageCircle className="w-5 h-5 text-indigo-600" />
                </div>
                <CardTitle className="text-lg font-semibold text-slate-900">Facebook</CardTitle>
              </div>
              <BadgeStatus className="bg-indigo-100 text-indigo-700 border-indigo-200">
                38% chuyển đổi
              </BadgeStatus>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Số leads:</span>
              <span className="font-bold text-slate-900">27</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Doanh số:</span>
              <span className="font-bold text-green-600">120.000.000 đ</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-1000 ease-out delay-200"
                style={{ width: '38%' }}
              >
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 group">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                  <Target className="w-5 h-5 text-green-600" />
                </div>
                <CardTitle className="text-lg font-semibold text-slate-900">Nhập tay</CardTitle>
              </div>
              <BadgeStatus className="bg-green-600 hover:bg-green-700 shadow-sm">55% chuyển đổi</BadgeStatus>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Số leads:</span>
              <span className="font-bold text-slate-900">11</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Doanh số:</span>
              <span className="font-bold text-green-600">80.000.000 đ</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out delay-400"
                style={{ width: '55%' }}
              >
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
