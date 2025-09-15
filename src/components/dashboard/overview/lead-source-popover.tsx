'use client';

import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';

type LeadSourceData = {
  name: string;
  value: number;
  percentage: string;
  color: string;
};

type LeadSourcePopoverProps = {
  source: LeadSourceData;
  children: React.ReactNode;
};

const LeadSourcePopover = ({ source, children }: LeadSourcePopoverProps) => {
  const [open, setOpen] = useState(false);

  // Mock data cho demo - trong thực tế sẽ lấy từ API
  const getSourceDetails = (sourceName: string) => {
    const sourceDetailsMap: Record<string, any> = {
      'Website': {
        totalLeads: 450,
        conversionRate: '12.5%',
        avgQuality: '8.2/10',
        trend: '+15% so với tháng trước',
        topPages: [
          'Trang chủ (35%)',
          'Sản phẩm A (28%)',
          'Blog (20%)',
          'Landing page (17%)',
        ],
        insights: [
          'Chất lượng leads cao từ blog',
          'Trang sản phẩm A có conversion tốt',
          'Cần tối ưu landing page',
          'Mobile traffic tăng 25%',
        ],
        actions: [
          'Tối ưu SEO cho blog',
          'A/B test landing page',
          'Cải thiện mobile UX',
          'Tăng content marketing',
        ],
      },
      'Facebook Ads': {
        totalLeads: 320,
        conversionRate: '8.7%',
        avgQuality: '7.1/10',
        trend: '+8% so với tháng trước',
        topPages: [
          'Campaign A (40%)',
          'Campaign B (30%)',
          'Retargeting (20%)',
          'Lookalike (10%)',
        ],
        insights: [
          'Campaign A có ROI cao nhất',
          'Retargeting hiệu quả tốt',
          'Lookalike cần tối ưu',
          'Video ads perform tốt hơn',
        ],
        actions: [
          'Scale up Campaign A',
          'Tối ưu Lookalike audience',
          'Tăng budget retargeting',
          'Tạo thêm video content',
        ],
      },
      'Google Ads': {
        totalLeads: 280,
        conversionRate: '10.2%',
        avgQuality: '7.8/10',
        trend: '+5% so với tháng trước',
        topPages: [
          'Search Ads (50%)',
          'Display Ads (25%)',
          'Shopping Ads (15%)',
          'YouTube Ads (10%)',
        ],
        insights: [
          'Search ads có quality score cao',
          'Display ads cần tối ưu targeting',
          'Shopping ads ROI tốt',
          'YouTube ads potential cao',
        ],
        actions: [
          'Mở rộng search keywords',
          'Tối ưu display targeting',
          'Tăng budget shopping ads',
          'Test thêm YouTube campaigns',
        ],
      },
      'Referral': {
        totalLeads: 150,
        conversionRate: '18.5%',
        avgQuality: '9.1/10',
        trend: '+22% so với tháng trước',
        topPages: [
          'Khách hàng cũ (45%)',
          'Đối tác (30%)',
          'Affiliate (15%)',
          'Word of mouth (10%)',
        ],
        insights: [
          'Chất lượng leads cao nhất',
          'Conversion rate tốt nhất',
          'Chi phí acquisition thấp',
          'Loyalty cao',
        ],
        actions: [
          'Mở rộng chương trình referral',
          'Tăng incentive cho referrer',
          'Phát triển affiliate network',
          'Cải thiện customer experience',
        ],
      },
    };

    return (
      sourceDetailsMap[sourceName] || {
        totalLeads: source.value,
        conversionRate: '10%',
        avgQuality: '7.5/10',
        trend: 'Không có dữ liệu',
        topPages: ['N/A'],
        insights: ['Cần thêm dữ liệu để phân tích'],
        actions: ['Thu thập thêm dữ liệu'],
      }
    );
  };

  const details = getSourceDetails(source.name);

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
              style={{ backgroundColor: source.color }}
            />
            <h3 className="font-semibold text-gray-900 text-sm">
              {source.name}
            </h3>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-lg font-bold text-blue-900">
                {details.totalLeads}
              </div>
              <div className="text-xs text-blue-600">Tổng leads</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-lg font-bold text-green-900">
                {details.conversionRate}
              </div>
              <div className="text-xs text-green-600">Tỷ lệ chuyển đổi</div>
            </div>
          </div>

          {/* Quality & Trend */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Chất lượng leads:
              </span>
              <span className="text-sm font-bold text-gray-900">
                {details.avgQuality}
              </span>
            </div>
            <div className="text-xs text-gray-500">{details.trend}</div>
          </div>

          {/* Top Sources/Campaigns */}
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-700 mb-2">
              Chi tiết nguồn:
            </h4>
            <ul className="space-y-1">
              {details.topPages
                .slice(0, 3)
                .map((page: string, index: number) => {
                  const key = `${index}`;
                  return (
                    <li
                      key={key}
                      className="text-xs text-gray-600 flex items-start gap-1"
                    >
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span>{page}</span>
                    </li>
                  );
                })}
            </ul>
          </div>

          {/* Insights & Actions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-semibold text-orange-600 mb-2">
                Insights:
              </h4>
              <ul className="space-y-1">
                {details.insights
                  .slice(0, 3)
                  .map((insight: string, index: number) => {
                    const key = `${index}`;
                    return (
                      <li
                        key={key}
                        className="text-xs text-gray-600 flex items-start gap-1"
                      >
                        <span className="text-orange-500 mt-0.5">•</span>
                        <span>{insight}</span>
                      </li>
                    );
                  })}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-green-600 mb-2">
                Hành động:
              </h4>
              <ul className="space-y-1">
                {details.actions
                  .slice(0, 3)
                  .map((action: string, index: number) => {
                    const key = `${index}`;
                    return (
                      <li
                        key={key}
                        className="text-xs text-gray-600 flex items-start gap-1"
                      >
                        <span className="text-green-500 mt-0.5">•</span>
                        <span>{action}</span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Chi phí/Lead</span>
              <span className="text-gray-500">ROI</span>
              <span className="text-gray-500">LTV</span>
            </div>
            <div className="text-blue-600 text-xs mt-1 cursor-pointer hover:underline">
              Xem báo cáo chi tiết
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LeadSourcePopover;
