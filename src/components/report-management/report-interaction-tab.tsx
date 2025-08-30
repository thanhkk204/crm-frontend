/* eslint-disable react/no-array-index-key */
'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import BadgeStatus from '@/components/ui/badge-status';
import { MessageCircle } from 'lucide-react';

export default function InteractionReportTab() {
  return (
    <div className="p-6 space-y-8 mt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Báo cáo tương tác
          </h2>
          <p className="text-slate-600">
            Phân tích hiệu quả tương tác qua các kênh
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-32 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="week">Tuần này</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="week">
            <SelectTrigger className="w-32 border-slate-200 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent"
          >
            Excel
          </Button>
          <Button
            variant="outline"
            className="border-slate-200 hover:bg-slate-50 shadow-sm bg-transparent"
          >
            PDF
          </Button>
        </div>
      </div>

      {/* Enhanced Channel Performance */}
      <div className="grid grid-cols-2 gap-8">
        <Card className="border-0 shadow-xl shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                </div>
                <CardTitle className="text-lg font-semibold text-slate-900">
                  Zalo
                </CardTitle>
              </div>
              <BadgeStatus className="bg-blue-600 hover:bg-blue-700 shadow-sm text-lg px-3 py-1">
                85.0%
              </BadgeStatus>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-sm font-medium text-slate-600">
                  Tương tác:
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-sm font-medium text-slate-600">
                  Chuyển đổi:
                </span>
                <p className="font-bold text-slate-900 text-lg">78</p>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-slate-600">
                Thời gian phản hồi:
              </span>
              <p className="font-bold text-blue-600 text-lg">45 phút</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-indigo-500/10 bg-gradient-to-br from-white to-indigo-50/30 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-indigo-600" />
                </div>
                <CardTitle className="text-lg font-semibold text-slate-900">
                  Facebook
                </CardTitle>
              </div>
              <BadgeStatus className="bg-indigo-100 text-indigo-700 border-indigo-200 text-lg px-3 py-1">
                78.0%
              </BadgeStatus>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-sm font-medium text-slate-600">
                  Tương tác:
                </span>
                <p className="font-bold text-slate-900 text-lg">890</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm font-medium text-slate-600">
                  Chuyển đổi:
                </span>
                <p className="font-bold text-slate-900 text-lg">45</p>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-slate-600">
                Thời gian phản hồi:
              </span>
              <p className="font-bold text-indigo-600 text-lg">1h 5m</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Response Time Analysis and Top Performers */}
      <div className="grid grid-cols-2 gap-8">
        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Phân tích thời gian phản hồi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-slate-900">Zalo</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">45 phút</p>
                <BadgeStatus className="bg-green-100 text-green-700 border-green-200 mt-1">
                  Tốt
                </BadgeStatus>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-indigo-600" />
                <span className="font-medium text-slate-900">Facebook</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">1h 5m</p>
                <BadgeStatus className="bg-yellow-100 text-yellow-700 border-yellow-200 mt-1">
                  Cần cải thiện
                </BadgeStatus>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl shadow-slate-500/10 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Nhân viên xuất sắc
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              {
                rank: '#1',
                name: 'Nguyễn Văn An',
                interactions: '320 tương tác',
                rate: '92.0%',
                time: '25 phút',
                color: 'bg-yellow-500',
              },
              {
                rank: '#2',
                name: 'Trần Thị Bình',
                interactions: '280 tương tác',
                rate: '88.0%',
                time: '35 phút',
                color: 'bg-gray-400',
              },
              {
                rank: '#3',
                name: 'Lê Minh Chánh',
                interactions: '245 tương tác',
                rate: '82.0%',
                time: '50 phút',
                color: 'bg-amber-600',
              },
            ].map((person, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-xl border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 ${person.color} rounded-full flex items-center justify-center shadow-lg`}
                  >
                    <span className="text-sm font-bold text-white">
                      {person.rank}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {person.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      {person.interactions}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{person.rate}</p>
                  <p className="text-sm text-slate-600">{person.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
