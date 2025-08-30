'use client';

import CardUI from '@/components/core-ui/card-ui';
import CircleFilled from '@/components/core-ui/circle-filled';
import BottleneckItemPopover from '@/components/dashboard/overview/bottleneck-item-popover';
import TextTitle from '@/components/design/text-title';
import TextWithIcon from '@/components/design/text-with-icon';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { useDashboardFunnelQuery } from '@/generated/graphql';
import { useState } from 'react';
import { FaFacebookF, FaGlobe, FaRobot, FaUserEdit } from 'react-icons/fa';
import { SiZalo } from 'react-icons/si';

const LeadSources = () => {
  const [open, setOpen] = useState(false);
  const [showCalculationGuide, setShowCalculationGuide] = useState(false);
  const { data } = useDashboardFunnelQuery();
  const sources = data?.leadAnalytic?.sourceAnalytics || [];

  // Config màu sắc và icon cho từng nguồn lead
  const LEAD_SOURCE_CONFIG: Record<
    string,
    { color: string; bg: string; border: string; icon: React.ReactNode }
  > = {
    ZALO: {
      color: 'bg-[#0084ff]',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: <SiZalo className="w-4 h-4 text-white" />, // Zalo icon
    },
    FACEBOOK: {
      color: 'bg-[#1877f3]',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: <FaFacebookF className="w-4 h-4 text-white" />, // Facebook icon
    },
    MANUAL: {
      color: 'bg-[#6366f1]',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      icon: <FaUserEdit className="w-4 h-4 text-white" />, // Manual icon
    },
    API: {
      color: 'bg-[#10b981]',
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: <FaRobot className="w-4 h-4 text-white" />, // API icon
    },
    WEBSITE: {
      color: 'bg-[#f59e42]',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      icon: <FaGlobe className="w-4 h-4 text-white" />, // Website icon
    },
  };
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
        <Button variant="link" className="p-0" onClick={() => setOpen(true)}>
          Chi tiết
        </Button>
      </div>

      {/* Lead Sources Performance */}
      <div className="space-y-4 mb-6">
        {sources.map((src, idx) => {
          // config luôn tồn tại vì fallback MANUAL
          const fallbackConfig = {
            color: 'bg-[#6366f1]',
            bg: 'bg-purple-50',
            border: 'border-purple-200',
            icon: <FaUserEdit className="w-4 h-4 text-white" />,
          };
          const config
            = LEAD_SOURCE_CONFIG[src.source as keyof typeof LEAD_SOURCE_CONFIG]
              || fallbackConfig;
          return (
            <div
              key={src.source || idx}
              className={`flex items-center justify-between p-3 ${config.bg} rounded-lg border ${config.border} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${config.color} rounded-full flex items-center justify-center`}
                >
                  {config.icon}
                </div>
                <div>
                  <div className="font-semibold text-blue-900">{src.label}</div>
                  <div className="text-sm text-blue-700">
                    {src.count}
                    {' '}
                    leads •
                    {src.percentage}
                    %
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">
                  {src.percentage}
                  %
                </div>
                <div className="text-xs text-green-600">&nbsp;</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottleneck Analysis */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <TextWithIcon
            color="red"
            icon="IconAlertTriangle"
            title="Điểm tắc nghẽn"
            className="mr-2"
            classNameTitle="text-base font-bold"
          />
          <button
            onClick={() => setShowCalculationGuide(!showCalculationGuide)}
            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors"
            type="button"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Cách tính
          </button>
        </div>
        {showCalculationGuide && (
          <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h5 className="font-semibold text-blue-900 mb-3 flex items-center">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Hướng dẫn tính điểm tắc nghẽn
            </h5>
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Response Time Calculation */}
                <div className="bg-white p-3 rounded border border-red-100">
                  <h6 className="font-medium text-red-700 mb-2 flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                    Thời gian phản hồi
                  </h6>
                  <div className="text-xs text-gray-600 space-y-1">
                    <div className="bg-blue-50 p-2 rounded mb-2 border-l-2 border-blue-400">
                      <p className="font-medium text-blue-800 mb-1">
                        📋 Định nghĩa:
                      </p>
                      <p className="text-blue-700">
                        Thời gian từ khi
                        {' '}
                        <strong>nhận lead</strong>
                        {' '}
                        cho tới khi
                        {' '}
                        <strong>liên hệ</strong>
                        {' '}
                        (gọi điện, nhắn tin, email) lần
                        đầu tiên
                      </p>
                    </div>
                    <p>
                      <strong>Công thức:</strong>
                    </p>
                    <p>Tổng thời gian phản hồi ÷ Số leads</p>
                    <div className="bg-gray-50 p-2 rounded mt-2">
                      <p>
                        <strong>Ví dụ:</strong>
                      </p>
                      <p>• Lead A: Nhận 9:00 → Gọi 11:30 = 2.5h</p>
                      <p>• Lead B: Nhận 14:00 → SMS 17:00 = 3h</p>
                      <p>• Lead C: Nhận 16:00 → Gọi 18:30 = 2.5h</p>
                      <p className="mt-1 font-medium">
                        ➜ Trung bình: 8h ÷ 3 = 2.67h
                      </p>
                    </div>
                    <div className="mt-2">
                      <p className="text-red-600">
                        <strong>Mức độ nghiêm trọng:</strong>
                      </p>
                      <p>🟢 &lt; 1 giờ: Tốt</p>
                      <p>🟡 1-3 giờ: Chấp nhận</p>
                      <p>🔴 &gt; 3 giờ: Nghiêm trọng</p>
                    </div>
                    <div className="mt-2 text-xs bg-yellow-50 p-2 rounded border border-yellow-200">
                      <p className="font-medium text-yellow-800">⚠️ Lưu ý:</p>
                      <p className="text-yellow-700">
                        Chỉ tính trong giờ làm việc (8:00-17:30). Leads cuối
                        tuần được tính từ thứ 2.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Negotiation Stage Calculation */}
                <div className="bg-white p-3 rounded border border-yellow-100">
                  <h6 className="font-medium text-yellow-700 mb-2 flex items-center">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                    Giai đoạn đàm phán
                  </h6>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>
                      <strong>Công thức:</strong>
                    </p>
                    <p>Số leads tồn đọng × Số ngày trung bình</p>
                    <div className="bg-gray-50 p-2 rounded mt-2">
                      <p>
                        <strong>Ví dụ:</strong>
                      </p>
                      <p>124 leads × 5 ngày = 620 điểm tắc nghẽn</p>
                    </div>
                    <div className="mt-2">
                      <p className="text-yellow-600">
                        <strong>Mức độ nghiêm trọng:</strong>
                      </p>
                      <p>🟢 &lt; 200: Tốt</p>
                      <p>🟡 200-500: Chú ý</p>
                      <p>🔴 &gt; 500: Nghiêm trọng</p>
                    </div>
                  </div>
                </div>
                {/* Assignment Calculation */}
                <div className="bg-white p-3 rounded border border-blue-100">
                  <h6 className="font-medium text-blue-700 mb-2 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Phân bổ leads
                  </h6>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>
                      <strong>Công thức:</strong>
                    </p>
                    <p>(Leads chưa assign ÷ Tổng leads) × 100%</p>
                    <div className="bg-gray-50 p-2 rounded mt-2">
                      <p>
                        <strong>Ví dụ:</strong>
                      </p>
                      <p>(67 ÷ 335) × 100% = 20%</p>
                    </div>
                    <div className="mt-2">
                      <p className="text-blue-600">
                        <strong>Mức độ nghiêm trọng:</strong>
                      </p>
                      <p>🟢 &lt; 5%: Tốt</p>
                      <p>🟡 5-15%: Chấp nhận</p>
                      <p>🔴 &gt; 15%: Nghiêm trọng</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Overall Scoring */}
              <div className="border-t pt-3">
                <h6 className="font-medium text-gray-800 mb-2">
                  📊 Tính điểm tổng thể:
                </h6>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-xs text-gray-600 mb-2">
                    <strong>Điểm tắc nghẽn tổng thể</strong>
                    {' '}
                    = (Điểm phản hồi ×
                    40%) + (Điểm đàm phán × 35%) + (Điểm phân bổ × 25%)
                  </p>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className="text-center p-2 bg-green-100 rounded">
                      <div className="font-semibold text-green-700">Tốt</div>
                      <div className="text-green-600">0-30 điểm</div>
                    </div>
                    <div className="text-center p-2 bg-yellow-100 rounded">
                      <div className="font-semibold text-yellow-700">Chú ý</div>
                      <div className="text-yellow-600">31-60 điểm</div>
                    </div>
                    <div className="text-center p-2 bg-orange-100 rounded">
                      <div className="font-semibold text-orange-700">
                        Cảnh báo
                      </div>
                      <div className="text-orange-600">61-80 điểm</div>
                    </div>
                    <div className="text-center p-2 bg-red-100 rounded">
                      <div className="font-semibold text-red-700">
                        Nghiêm trọng
                      </div>
                      <div className="text-red-600">81-100 điểm</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Tips */}
              <div className="border-t pt-3">
                <h6 className="font-medium text-gray-800 mb-2 flex items-center">
                  💡 Mẹo tối ưu hóa:
                </h6>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>
                    {'• '}
                    <strong>Theo dõi hàng ngày:</strong>
                    {' '}
                    Kiểm tra điểm tắc nghẽn
                    mỗi sáng để phát hiện sớm vấn đề
                  </li>
                  <li>
                    {'• '}
                    <strong>Thiết lập cảnh báo:</strong>
                    {' '}
                    Tự động thông báo khi
                    điểm vượt ngưỡng cho phép
                  </li>
                  <li>
                    {'• '}
                    <strong>Phân tích xu hướng:</strong>
                    {' '}
                    So sánh với tuần/tháng
                    trước để đánh giá cải thiện
                  </li>
                  <li>
                    {'• '}
                    <strong>Hành động nhanh:</strong>
                    {' '}
                    Ưu tiên xử lý các tắc
                    nghẽn có điểm cao nhất trước
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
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
            <CardUI
              bg="red"
              border="red"
              className="flex items-center justify-between gap-3 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <CircleFilled size="sm" color="red" />
                <TextTitle className="text-red-900 text-sm font-bold">
                  Thời gian phản hồi leads
                </TextTitle>
              </div>

              <div className="text-right">
                <div className="text-sm font-bold text-red-900">3.2 giờ</div>
                <div className="text-xs text-red-600">
                  +25% so với tháng trước
                </div>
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
                <span className="text-sm font-medium text-yellow-900">
                  Giai đoạn &quot;Đàm phán&quot;
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-yellow-900">
                  124 leads
                </div>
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
                <span className="text-sm font-medium text-blue-900">
                  Phân bổ leads
                </span>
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
              <DialogTitle className="text-xl font-bold">
                Chi tiết Nguồn Leads & Phân tích
              </DialogTitle>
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
                  <div className="text-lg font-semibold text-green-900">
                    12.4%
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-purple-50 border border-purple-100">
                  <div className="text-xs text-purple-700">
                    Chi phí/Lead (avg)
                  </div>
                  <div className="text-lg font-semibold text-purple-900">
                    45.000đ
                  </div>
                </div>
              </div>

              {/* Bảng chi tiết nguồn */}
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-600">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">
                        Nguồn
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Leads
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">%</th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Chuyển đổi
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        CPL
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        name: 'Facebook Ads',
                        leads: 245,
                        percent: '24.5%',
                        convert: '14.2%',
                        cpl: '40.000đ',
                      },
                      {
                        name: 'Google Ads',
                        leads: 182,
                        percent: '18.2%',
                        convert: '11.1%',
                        cpl: '55.000đ',
                      },
                      {
                        name: 'Website',
                        leads: 153,
                        percent: '15.3%',
                        convert: '9.7%',
                        cpl: '35.000đ',
                      },
                    ].map(row => (
                      <tr key={row.name} className="border-t">
                        <td className="py-3 px-4 font-medium text-gray-800">
                          {row.name}
                        </td>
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
