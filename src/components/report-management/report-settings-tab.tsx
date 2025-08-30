/* eslint-disable react/no-array-index-key */
'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardTitle } from '@/components/shadcn-ui/card';
import { BarChart2, Download, Eye, Pencil, Plus, Trash2 } from 'lucide-react';

export default function SettingsReportTab() {
  const savedReports = [
    {
      title: 'Doanh số Team A - Tháng 6',
      description: 'Doanh số • Team A, 01/06 - 30/06/2025',
      createdAt: '1/6/2025',
      lastRun: '11/6/2025',
    },
    {
      title: 'Hiệu suất Lead Facebook',
      description: 'Nguồn Lead • Facebook, VIP, Tuần này',
      createdAt: '28/5/2025',
      lastRun: '10/6/2025',
    },
    {
      title: 'So sánh Q1 vs Q2',
      description: 'So sánh • Q1 2025 vs Q2 2025',
      createdAt: '15/5/2025',
      lastRun: '8/6/2025',
    },
  ];

  const reportTemplates = [
    {
      icon: <BarChart2 className="w-6 h-6 text-blue-600" />,
      title: 'Doanh số hàng tuần',
      description: 'Báo cáo doanh số theo tuần',
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-green-600" />,
      title: 'Hiệu suất Sales',
      description: 'Đánh giá hiệu quả bán hàng',
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-purple-600" />,
      title: 'Phân tích Lead',
      description: 'Hiệu quả các nguồn lead',
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-orange-600" />,
      title: 'Báo cáo tùy chỉnh',
      description: 'Tạo báo cáo theo nhu cầu',
    },
  ];

  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Báo cáo Tùy chỉnh
          </h2>
          <p className="text-slate-600">
            Tạo và quản lý các báo cáo theo nhu cầu riêng
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25">
          <Plus className="w-4 h-4 mr-2" />
          Tạo báo cáo mới
        </Button>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-slate-900">Báo cáo đã lưu</h3>
        <p className="text-sm text-slate-600">
          Các báo cáo tùy chỉnh đã được tạo và lưu
        </p>
        <div className="space-y-4">
          {savedReports.map((report, index) => (
            <Card
              key={index}
              className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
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
                    className="w-6 h-6 text-slate-500"
                  >
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <div>
                    <CardTitle className="text-lg font-semibold text-slate-900">
                      {report.title}
                    </CardTitle>
                    <p className="text-sm text-slate-600">
                      {report.description}
                    </p>
                    <p className="text-xs text-slate-500">
                      Tạo:
                      {' '}
                      {report.createdAt}
                      {' '}
                      • Chạy gần nhất:
                      {' '}
                      {report.lastRun}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Eye className="w-5 h-5 text-slate-500 cursor-pointer hover:text-blue-600" />
                  <Pencil className="w-5 h-5 text-slate-500 cursor-pointer hover:text-blue-600" />
                  <Download className="w-5 h-5 text-slate-500 cursor-pointer hover:text-blue-600" />
                  <Trash2 className="w-5 h-5 text-slate-500 cursor-pointer hover:text-red-600" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-slate-900">Mẫu báo cáo</h3>
        <p className="text-sm text-slate-600">
          Các mẫu báo cáo có sẵn để bắt đầu nhanh
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportTemplates.map((template, index) => (
            <Card
              key={index}
              className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 rounded-full bg-slate-100">
                  {template.icon}
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    {template.title}
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    {template.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
