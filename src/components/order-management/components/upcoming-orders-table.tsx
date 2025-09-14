'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import { Eye, Send } from 'lucide-react';
import {
  calculateTimeRemaining,
  formatCurrency,
} from '@/utils/payment-reminder-utils';

type UpcomingOrdersTableProps = {
  orders: PaymentReminder[];
  onSendReminder: (orderId: string) => void;
  onViewDetails: (order: PaymentReminder) => void;
};

export const UpcomingOrdersTable = ({
  orders,
  onSendReminder,
  onViewDetails,
}: UpcomingOrdersTableProps) => {
  const handleSendEarlyReminder = (order: PaymentReminder) => {
    onSendReminder(order.id);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-yellow-50">
        <h3 className="text-lg font-semibold text-yellow-800">
          Đơn hàng sắp đến hạn thanh toán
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
                Còn lại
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
                  <div className="font-medium text-yellow-600">
                    {formatCurrency(order.total)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-yellow-600">
                    {order.deadline && calculateTimeRemaining(order.deadline)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleSendEarlyReminder(order)}
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Gửi nhắc nhở sớm"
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
