'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import BadgeStatus from '@/components/ui/badge-status';
import { Download, Eye, FileText } from 'lucide-react';

export default function RecentReports() {
  const recentReportsData = [
    {
      title: 'Doanh số tuần 23/2025',
      type: 'Doanh số',
      date: '7/6/2025',
      status: 'Hoàn thành',
      statusColor: 'text-white bg-blue-600 hover:bg-blue-700',
    },
    {
      title: 'Hiệu suất Team A - Tháng 6',
      type: 'Hiệu suất',
      date: '6/6/2025',
      status: 'Hoàn thành',
      statusColor: 'text-white bg-blue-600 hover:bg-blue-700',
    },
    {
      title: 'Phân tích Lead Facebook',
      type: 'Nguồn Lead',
      date: '5/6/2025',
      status: 'Đang xử lý',
      statusColor: 'text-white bg-yellow-500 hover:bg-yellow-600',
    },
  ];

  return (
    <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-slate-900">
          Báo cáo gần đây
        </CardTitle>
        <p className="text-sm text-slate-600 mt-1">
          Các báo cáo được tạo trong 7 ngày qua
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentReportsData.map((report, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-slate-100 rounded-lg">
                <FileText className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">{report.title}</p>
                <p className="text-sm text-slate-600">
                  {report.type}
                  {' '}
                  •
                  {report.date}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <BadgeStatus className={report.statusColor}>
                {report.status}
              </BadgeStatus>
              <Button variant="ghost" size="sm" className="hover:bg-slate-100">
                <Eye className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-slate-100">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
