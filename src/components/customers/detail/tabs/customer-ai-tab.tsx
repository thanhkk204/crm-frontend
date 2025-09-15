'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { AlertTriangle, BarChart3, RefreshCw, Zap } from 'lucide-react';
import { Button } from '@/components/shadcn-ui/button';

type CustomerAiTabProps = {
  customer: CustomerDisplayData;
  onRefreshSuggestions?: () => void;
};

export default function CustomerAiTab({
  customer,
  onRefreshSuggestions,
}: CustomerAiTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h5 className="font-medium text-gray-900">AI Gợi ý cho khách hàng</h5>
        <Button
          onClick={onRefreshSuggestions}
          variant="outline"
          size="sm"
          className="flex items-center space-x-1"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Làm mới gợi ý</span>
        </Button>
      </div>

      {/* AI Risk Assessment */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <h6 className="font-medium text-blue-900">Đánh giá tổng thể</h6>
            <div className="text-sm text-blue-700 mt-1 space-y-0.5">
              <span>
                Khách hàng
                {' '}
                {customer.statusDisplay === 'Hoạt động'
                  ? 'đang hoạt động'
                  : 'không hoạt động'}
                .
              </span>
              <span>
                Hạng khách hàng:
                {' '}
                {customer.tierDisplay || 'Chưa phân hạng'}
                .
              </span>
              <span>
                Hành vi:
                {customer.behaviorDisplay}
                .
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Recommendations */}
      <div className="space-y-3">
        <h6 className="font-medium text-gray-900">Gợi ý hành động</h6>

        {customer.statusDisplay !== 'Hoạt động' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-3 h-3 text-red-600" />
              </div>
              <div className="flex-1">
                <h6 className="font-medium text-red-900">
                  Ưu tiên cao - Khách hàng không hoạt động
                </h6>
                <p className="text-sm text-red-700 mt-1">
                  Liên hệ ngay để tái kích hoạt khách hàng. Đề xuất ưu đãi đặc
                  biệt hoặc lịch tư vấn.
                </p>
                <div className="flex space-x-2 mt-2">
                  <Button
                    size="sm"
                    className="bg-red-600 text-white hover:bg-red-700"
                  >
                    Gọi ngay
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-200 text-red-700 hover:bg-red-50"
                  >
                    Gửi ưu đãi
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* {customer.currentBehavior?.behaviorType === CustomerBehaviorType.NEW_CUSTOMER && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-green-600" />
              </div>
              <div className="flex-1">
                <h6 className="font-medium text-green-900">Cơ hội phát triển - Khách hàng mới</h6>
                <p className="text-sm text-green-700 mt-1">
                  Khách hàng mới có tiềm năng. Đề xuất các gói dịch vụ phù hợp để xây dựng mối quan hệ.
                </p>
                <div className="flex space-x-2 mt-2">
                  <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                    Tư vấn sản phẩm
                  </Button>
                  <Button size="sm" variant="outline" className="border-green-200 text-green-700 hover:bg-green-50">
                    Gửi hướng dẫn
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )} */}
      </div>

      {/* AI Insights */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="flex-1">
            <h6 className="font-medium text-purple-900">Phân tích hành vi</h6>
            <div className="text-sm text-purple-700 mt-1 space-y-1">
              <p>
                • Trạng thái:
                {customer.statusDisplay}
              </p>
              <p>
                • Hạng khách hàng:
                {customer.tierDisplay}
              </p>
              <p>
                • Thời gian khách hàng:
                {customer.lifetimeDaysDisplay}
              </p>
              <p>
                • Lần mua cuối:
                {customer.daysSinceLastOrderDisplay}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
