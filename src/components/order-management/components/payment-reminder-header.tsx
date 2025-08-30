'use client';

import { Bell } from 'lucide-react';

export const PaymentReminderHeader = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center space-x-3 mb-2">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <Bell className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Quản lý Nhắc thanh toán
        </h3>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed">
        Tính năng này giúp bạn tự động gửi nhắc thanh toán đến
        {' '}
        <strong>khách hàng</strong>
        {' '}
        (qua email/SMS) và thông báo cho
        {' '}
        <strong>người phụ trách</strong>
        {' '}
        để theo dõi các đơn hàng chưa thanh
        toán.
      </p>
    </div>
  );
};
