'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { Download } from 'lucide-react';

export default function ProcessReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Phân tích Quy trình Bán hàng
          </h2>
          <p className="text-slate-600">
            Theo dõi hiệu quả chuyển đổi qua các giai đoạn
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

      {/* Enhanced Sales Funnel */}
      <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900">
            Phễu chuyển đổi
          </CardTitle>
          <p className="text-sm text-slate-600 mt-1">
            Số lượng leads qua các giai đoạn bán hàng
          </p>
        </CardHeader>
        <CardContent className="space-y-8">
          {[
            {
              step: '1',
              title: 'Tiếp nhận',
              leads: '150 leads',
              conversion: '85%',
              time: '1 ngày',
              dropout: '15%',
              width: '100%',
            },
            {
              step: '2',
              title: 'Tư vấn',
              leads: '128 leads',
              conversion: '75%',
              time: '3 ngày',
              dropout: '25%',
              width: '85%',
            },
            {
              step: '3',
              title: 'Báo giá',
              leads: '96 leads',
              conversion: '60%',
              time: '5 ngày',
              dropout: '40%',
              width: '64%',
            },
            {
              step: '4',
              title: 'Chốt Deal',
              leads: '58 leads',
              conversion: '45%',
              time: '7 ngày',
              dropout: '55%',
              width: '39%',
            },
          ].map((stage, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-lg font-bold text-white">
                      {stage.step}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-lg">
                      {stage.title}
                    </p>
                    <p className="text-sm text-slate-600">{stage.leads}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-6 text-right">
                  <div>
                    <p className="text-sm text-slate-600">Tỷ lệ chuyển đổi</p>
                    <p className="font-bold text-green-600">
                      {stage.conversion}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Thời gian TB</p>
                    <p className="font-bold text-orange-600">{stage.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Tỷ lệ rớt</p>
                    <p className="font-bold text-red-600">{stage.dropout}</p>
                  </div>
                </div>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: stage.width,
                    animationDelay: `${index * 300}ms`,
                  }}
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
