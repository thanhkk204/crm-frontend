'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/shadcn-ui/popover';
import { useState } from 'react';

type FunnelStageData = {
  statusLabel: string;
  count: number;
  formattedPercentage: string;
  statusColor: string;
  reasons?: {
    causes: string[];
    solutions: string[];
  };
};

type FunnelStagePopoverProps = {
  stage: FunnelStageData;
  children: React.ReactNode;
  dropoffRate?: string;
};

const FunnelStagePopover = ({ stage, children, dropoffRate }: FunnelStagePopoverProps) => {
  const [open, setOpen] = useState(false);

  // Mock data cho demo - trong thực tế sẽ lấy từ API
  const getStageDetails = (statusLabel: string) => {
    const stageDetailsMap: Record<string, any> = {
      'Thời gian phản hồi leads': {
        timeMetric: '3.2 giờ',
        comparison: '+25% so với tháng trước',
        causes: [
          'Khách hàng chưa sẵn sàng quyết định',
          'Giá cả chưa phù hợp',
          'Thiếu thông tin sản phẩm',
          'Competitor can thiệp',
        ],
        solutions: [
          'Follow up định kỳ',
          'Cung cấp thêm ưu đãi',
          'Demo sản phẩm chi tiết',
          'Tạo sense of urgency',
        ],
      },
      'Giai đoạn "Đàm phán"': {
        timeMetric: '124 leads',
        comparison: 'Tồn đọng 5 ngày',
        causes: [
          'Khách hàng chưa sẵn sàng quyết định',
          'Giá cả chưa phù hợp',
          'Thiếu thông tin sản phẩm',
          'Competitor can thiệp',
        ],
        solutions: [
          'Follow up định kỳ',
          'Cung cấp thêm ưu đãi',
          'Demo sản phẩm chi tiết',
          'Tạo sense of urgency',
        ],
      },
    };

    return stageDetailsMap[statusLabel] || {
      timeMetric: `${stage.count} leads`,
      comparison: dropoffRate ? `${dropoffRate}% tỷ lệ rời bỏ` : 'Không có dữ liệu',
      causes: [
        'Khách hàng chưa sẵn sàng quyết định',
        'Giá cả chưa phù hợp',
        'Thiếu thông tin sản phẩm',
      ],
      solutions: [
        'Follow up định kỳ',
        'Cung cấp thêm ưu đãi',
        'Demo sản phẩm chi tiết',
      ],
    };
  };

  const details = getStageDetails(stage.statusLabel);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="cursor-pointer"
        >
          {children}
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 bg-white border border-gray-200 shadow-lg rounded-lg"
        side="right"
        align="start"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: stage.statusColor }}
            />
            <h3 className="font-semibold text-gray-900 text-sm">
              {stage.statusLabel}
            </h3>
          </div>

          {/* Metrics */}
          <div className="mb-4">
            <div className="text-lg font-bold text-gray-900 mb-1">
              {details.timeMetric}
            </div>
            <div className="text-xs text-gray-500">
              {details.comparison}
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Số lượng leads tồn đọng ở giai đoạn đàm phán quá lâu
            </p>
          </div>

          {/* Causes and Solutions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-semibold text-red-600 mb-2">
                Nguyên nhân:
              </h4>
              <ul className="space-y-1">
                {details.causes.map((cause: string, index: number) => {
                  const key = `cause-${index}`;
                  return (
                    <li key={key} className="text-xs text-gray-600 flex items-start gap-1">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>{cause}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-green-600 mb-2">
                Giải pháp:
              </h4>
              <ul className="space-y-1">
                {details.solutions.map((solution: string, index: number) => {
                  const key = `solution-${index}`;
                  return (
                    <li key={key} className="text-xs text-gray-600 flex items-start gap-1">
                      <span className="text-green-500 mt-0.5">•</span>
                      <span>{solution}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Sản phẩm</span>
              <span className="text-gray-500">Doanh thu</span>
              <span className="text-gray-500">Tỷ lệ ưu/ưu</span>
            </div>
            <div className="text-blue-600 text-xs mt-1 cursor-pointer hover:underline">
              Xem báo cáo đầy đủ
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default FunnelStagePopover;
