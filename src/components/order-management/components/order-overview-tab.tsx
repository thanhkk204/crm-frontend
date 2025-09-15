'use client';

import type { OrderState } from '@/types/order';
import { ORDER_STATE_LABELS } from '@/types/order';
import {
  Building2,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Tag,
  Target,
  Upload,
  Zap,
} from 'lucide-react';
import { Button } from './ui/button';

type OrderOverviewTabProps = {
  order: any;
  orderDetails: any;
  formatCurrency: (amount: number) => string;
  getStatusColor: (status: OrderState) => string;
  getPaymentStatusColor: (status: string) => string;
  getPaymentStatusText: (status: string) => string;
  calculateTimeRemaining: (deadline: string) => string;
  onShowStatusModal: () => void;
  onShowRefundModal: () => void;
};

export const OrderOverviewTab = ({
  order,
  orderDetails,
  formatCurrency,
  getStatusColor,
  getPaymentStatusColor,
  getPaymentStatusText,
  calculateTimeRemaining,
  onShowStatusModal,
  onShowRefundModal,
}: OrderOverviewTabProps) => {
  return (
    <div className="space-y-6 p-6">
      {/* Order Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Thông tin đơn hàng
            </h3>
            <Button size="sm" onClick={onShowStatusModal}>
              Cập nhật trạng thái
            </Button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Mã đơn:</span>
              <span className="font-medium">{order?.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Trạng thái:</span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(order?.status || 'DRAFT')}`}
              >
                {order
                  ? ORDER_STATE_LABELS[order.status as OrderState]
                  : 'Không xác định'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Thanh toán:</span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded border ${getPaymentStatusColor('unpaid')}`}
              >
                {getPaymentStatusText('unpaid')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Phương thức:</span>
              <span className="font-medium capitalize">
                {orderDetails.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tổng tiền:</span>
              <span className="font-bold text-lg text-blue-600">
                {formatCurrency(orderDetails.total)}
              </span>
            </div>
            {orderDetails.deadline && (
              <div className="flex justify-between">
                <span className="text-gray-600">Thời hạn:</span>
                <span
                  className={`font-medium ${orderDetails.isOverdue ? 'text-red-600' : 'text-gray-900'}`}
                >
                  {orderDetails.isOverdue
                    ? 'Quá hạn'
                    : calculateTimeRemaining(orderDetails.deadline)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">
            Thông tin khách hàng
          </h3>

          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">
                  {order?.customerName}
                </div>
                {orderDetails.isVip && (
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800 mt-1">
                    <Target className="w-3 h-3 mr-1" />
                    VIP
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-400 hover:text-blue-600">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-blue-600">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-gray-400 mr-2" />
                <span>{order?.customerPhone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-gray-400 mr-2" />
                <span>{orderDetails.customerEmail}</span>
              </div>
              {orderDetails.customerCompany && (
                <div className="flex items-center">
                  <Building2 className="w-4 h-4 text-gray-400 mr-2" />
                  <span>{orderDetails.customerCompany}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      {orderDetails.tags.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Nhãn</h3>
          <div className="flex flex-wrap gap-2">
            {orderDetails.tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm border border-blue-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
          <MessageSquare className="w-4 h-4" />
          <span className="text-sm">Gửi tin nhắn</span>
        </button>
        <button className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Upload className="w-4 h-4" />
          <span className="text-sm">Gắn hóa đơn</span>
        </button>
        <button className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Tag className="w-4 h-4" />
          <span className="text-sm">Gắn nhãn</span>
        </button>
        <button
          onClick={onShowRefundModal}
          className="flex items-center justify-center space-x-2 px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="text-sm">Hoàn/Hủy</span>
        </button>
      </div>

      {/* Upsell/Cross-sell Suggestions */}
      {(orderDetails.upsellSuggestions?.length
        || orderDetails.crosssellSuggestions?.length) && (
        <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
          <h3 className="text-lg font-medium text-blue-900 mb-4">
            <Zap className="w-5 h-5 inline mr-2" />
            Đề xuất bán thêm
          </h3>

          {orderDetails.upsellSuggestions
            && orderDetails.upsellSuggestions.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-blue-800 mb-2">
                Nâng cấp (Upsell)
              </h4>
              <div className="space-y-2">
                {orderDetails.upsellSuggestions.map(
                  (product: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-white rounded border"
                    >
                      <div>
                        <div className="font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatCurrency(product.basePrice)}
                        </div>
                      </div>
                      <Button size="sm">Đề xuất</Button>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          {orderDetails.crosssellSuggestions
            && orderDetails.crosssellSuggestions.length > 0 && (
            <div>
              <h4 className="font-medium text-blue-800 mb-2">
                Sản phẩm bổ sung (Cross-sell)
              </h4>
              <div className="space-y-2">
                {orderDetails.crosssellSuggestions.map(
                  (product: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-white rounded border"
                    >
                      <div>
                        <div className="font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatCurrency(product.basePrice)}
                        </div>
                      </div>
                      <Button size="sm">Đề xuất</Button>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
