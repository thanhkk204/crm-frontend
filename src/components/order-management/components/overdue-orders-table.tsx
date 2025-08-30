'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import {
  calculateDaysOverdue,
  formatCurrency,
  getReminderBadgeColor,
} from '@/utils/payment-reminder-utils';
import { Check, Eye, Send } from 'lucide-react';

type OverdueOrdersTableProps = {
  orders: PaymentReminder[];
  onSendReminder: (orderId: string) => void;
  onMarkAsPaid: (orderId: string) => void;
  onViewDetails: (order: PaymentReminder) => void;
};

export const OverdueOrdersTable = ({
  orders,
  onSendReminder,
  onMarkAsPaid,
  onViewDetails,
}: OverdueOrdersTableProps) => {
  const handleSendReminder = (order: PaymentReminder) => {
    onSendReminder(order.id);
  };

  const handleMarkAsPaid = (order: PaymentReminder) => {
    onMarkAsPaid(order.id);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-red-50">
        <h3 className="text-lg font-semibold text-red-800">
          Đơn hàng quá hạn thanh toán
        </h3>
      </div>
      <div
        className="overflow-x-auto max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400"
        style={{
          scrollBehavior: 'smooth',
          scrollbarWidth: 'thin',
          scrollbarColor: '#d1d5db #f3f4f6',
        }}
      >
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Mã đơn
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Khách hàng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tổng tiền
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Quá hạn
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Lần nhắc
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">
                    {order.orderNumber}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="font-medium text-gray-900">
                      {order.customer.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {order.customer.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-red-600">
                    {formatCurrency(order.total)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-red-600">
                    {order.deadline && calculateDaysOverdue(order.deadline)}
                    {' '}
                    ngày
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${getReminderBadgeColor(order.remindersSent)}`}
                  >
                    {order.remindersSent}
                    {' '}
                    lần
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleSendReminder(order)}
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Gửi nhắc nhở"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onViewDetails(order)}
                      className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMarkAsPaid(order)}
                      className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
                      title="Đánh dấu đã thanh toán"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
