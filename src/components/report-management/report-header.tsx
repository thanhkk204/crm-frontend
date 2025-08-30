'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Bell, Plus } from 'lucide-react';

type ReportHeaderProps = {
  onCreateReportClick: () => void;
};

export default function ReportHeader({
  onCreateReportClick,
}: ReportHeaderProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 px-6 py-5 ">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Báo cáo & Phân tích
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Theo dõi hiệu quả kinh doanh và phân tích dữ liệu
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            className="border-slate-200 hover:bg-slate-50 bg-transparent"
          >
            <Bell className="w-4 h-4 mr-2" />
            Thông báo
          </Button>
          <Button
            onClick={onCreateReportClick}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 transition-all duration-200"
          >
            <Plus className="w-4 h-4 mr-2" />
            Tạo báo cáo mới
          </Button>
        </div>
      </div>
    </div>
  );
}
