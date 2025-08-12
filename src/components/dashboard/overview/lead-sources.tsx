'use client';

import CardUI from '@/components/core-ui/card-ui';
import CircleFilled from '@/components/core-ui/circle-filled';
import BottleneckItemPopover from '@/components/dashboard/overview/bottleneck-item-popover';
import LeadSourcePopover from '@/components/dashboard/overview/lead-source-popover';
import TextTitle from '@/components/design/text-title';
import TextWithIcon from '@/components/design/text-with-icon';
import { Button } from '@/components/shadcn-ui/button';
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { useState } from 'react';

const LeadSources = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-4">
        <TextWithIcon
          icon="IconUser"
          title="Nguồn Leads & Phân tích"
          classNameIcon="bg-gradient-to-r from-purple-500 to-purple-600 text-white"
          classNameTitle="text-base font-bold"
        >
        </TextWithIcon>
        <Button variant="link" className="p-0" onClick={() => setOpen(true)}>Chi tiết</Button>
      </div>

      {/* Lead Sources Performance */}
      <div className="space-y-4 mb-6">
        <LeadSourcePopover
          source={{
            name: 'Facebook Ads',
            value: 245,
            percentage: '24.5%',
            color: '#2563eb',
          }}
        >
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-blue-900">Facebook Ads</div>
                <div className="text-sm text-blue-700">245 leads • 24.5%</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-blue-900">92%</div>
              <div className="text-xs text-green-600">Chất lượng cao</div>
            </div>
          </div>
        </LeadSourcePopover>

        <LeadSourcePopover
          source={{
            name: 'Google Ads',
            value: 182,
            percentage: '18.2%',
            color: '#16a34a',
          }}
        >
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-green-900">Google Ads</div>
                <div className="text-sm text-green-700">182 leads • 18.2%</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-900">88%</div>
              <div className="text-xs text-green-600">Ổn định</div>
            </div>
          </div>
        </LeadSourcePopover>

        <LeadSourcePopover
          source={{
            name: 'Website',
            value: 153,
            percentage: '15.3%',
            color: '#ea580c',
          }}
        >
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2.4L6.4 1L1 6.4l1.4 1.4L7.8 2.4zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.14-7-7 3.14-7 7-7z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-orange-900">Website</div>
                <div className="text-sm text-orange-700">153 leads • 15.3%</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-orange-900">95%</div>
              <div className="text-xs text-orange-600">ROI cao</div>
            </div>
          </div>
        </LeadSourcePopover>
      </div>

      {/* Bottleneck Analysis */}
      <div className="border-t pt-4">
        <TextWithIcon
          color="red"
          icon="IconAlertTriangle"
          title="Điểm tắc nghẽn"
          className="mb-3"
          classNameTitle="text-base font-bold"
        />
        <div className="space-y-3">
          <BottleneckItemPopover
            item={{
              title: 'Thời gian phản hồi leads',
              count: '3.2 giờ',
              subtitle: '+25% so với tháng trước',
              color: '#ef4444',
              bgColor: 'bg-red-50',
              borderColor: 'border-red-200',
            }}
          >
            <CardUI bg="red" border="red" className="flex items-center justify-between gap-3 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center gap-2">
                <CircleFilled size="sm" color="red" />
                <TextTitle className="text-red-900 text-sm font-bold">Thời gian phản hồi leads</TextTitle>
              </div>

              <div className="text-right">
                <div className="text-sm font-bold text-red-900">3.2 giờ</div>
                <div className="text-xs text-red-600">+25% so với tháng trước</div>
              </div>
            </CardUI>
          </BottleneckItemPopover>

          <BottleneckItemPopover
            item={{
              title: 'Giai đoạn "Đàm phán"',
              count: '124 leads',
              subtitle: 'Tồn đọng 5 ngày',
              color: '#eab308',
              bgColor: 'bg-yellow-50',
              borderColor: 'border-yellow-200',
            }}
          >
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-sm font-medium text-yellow-900">Giai đoạn &quot;Đàm phán&quot;</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-yellow-900">124 leads</div>
                <div className="text-xs text-yellow-600">Tồn đọng 5 ngày</div>
              </div>
            </div>
          </BottleneckItemPopover>

          <BottleneckItemPopover
            item={{
              title: 'Phân bổ leads',
              count: '67 leads',
              subtitle: 'Chưa assign',
              color: '#3b82f6',
              bgColor: 'bg-blue-50',
              borderColor: 'border-blue-200',
            }}
          >
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm font-medium text-blue-900">Phân bổ leads</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-blue-900">67 leads</div>
                <div className="text-xs text-blue-600">Chưa assign</div>
              </div>
            </div>
          </BottleneckItemPopover>
        </div>

        {/* Dialog Chi tiết Nguồn Leads */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent size="4xl" className="max-w-5xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Chi tiết Nguồn Leads & Phân tích</DialogTitle>
            </DialogHeader>
            <DialogBody className="space-y-6">
              {/* Tổng quan nhanh */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="text-xs text-blue-700">Tổng leads</div>
                  <div className="text-lg font-semibold text-blue-900">580</div>
                </div>
                <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                  <div className="text-xs text-green-700">Tỷ lệ chuyển đổi</div>
                  <div className="text-lg font-semibold text-green-900">12.4%</div>
                </div>
                <div className="p-4 rounded-lg bg-purple-50 border border-purple-100">
                  <div className="text-xs text-purple-700">Chi phí/Lead (avg)</div>
                  <div className="text-lg font-semibold text-purple-900">45.000đ</div>
                </div>
              </div>

              {/* Bảng chi tiết nguồn */}
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-600">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">Nguồn</th>
                      <th className="text-right py-3 px-4 font-semibold">Leads</th>
                      <th className="text-right py-3 px-4 font-semibold">%</th>
                      <th className="text-right py-3 px-4 font-semibold">Chuyển đổi</th>
                      <th className="text-right py-3 px-4 font-semibold">CPL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Facebook Ads', leads: 245, percent: '24.5%', convert: '14.2%', cpl: '40.000đ' },
                      { name: 'Google Ads', leads: 182, percent: '18.2%', convert: '11.1%', cpl: '55.000đ' },
                      { name: 'Website', leads: 153, percent: '15.3%', convert: '9.7%', cpl: '35.000đ' },
                    ].map(row => (
                      <tr key={row.name} className="border-t">
                        <td className="py-3 px-4 font-medium text-gray-800">{row.name}</td>
                        <td className="py-3 px-4 text-right">{row.leads}</td>
                        <td className="py-3 px-4 text-right">{row.percent}</td>
                        <td className="py-3 px-4 text-right">{row.convert}</td>
                        <td className="py-3 px-4 text-right">{row.cpl}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Gợi ý hành động */}
              <div className="rounded-lg border bg-white p-4 mt-6">
                <div className="font-semibold mb-2">Đề xuất tối ưu</div>
                <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                  <li>Tăng ngân sách cho Facebook Ads +15% trong 2 tuần</li>
                  <li>Tối ưu landing page cho Website để tăng CR thêm ~2%</li>
                  <li>Chạy thử chiến dịch từ Tiktok để mở rộng nguồn</li>
                </ul>
              </div>
            </DialogBody>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
};

export default LeadSources;
