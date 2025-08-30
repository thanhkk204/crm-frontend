'use client';

import type { PaymentReminderStats } from '@/types/payment-reminder';
import { AlertTriangle, Bell, Clock, Send } from 'lucide-react';

type StatisticsCardsProps = {
  stats: PaymentReminderStats;
};

export const StatisticsCards = ({ stats }: StatisticsCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Overdue Orders */}
      <div className="bg-gradient-to-br from-red-50 to-white p-6 border border-red-100 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Đơn quá hạn</div>
            <div className="text-2xl font-bold text-red-600">
              {stats.overdueCount}
            </div>
          </div>
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div className="bg-gradient-to-br from-yellow-50 to-white p-6 border border-yellow-100 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Sắp đến hạn</div>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.upcomingCount}
            </div>
          </div>
          <Clock className="w-8 h-8 text-yellow-600" />
        </div>
      </div>

      {/* Multiple Reminders */}
      <div className="bg-gradient-to-br from-blue-50 to-white p-6 border border-blue-100 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Đã nhắc nhiều lần</div>
            <div className="text-2xl font-bold text-blue-600">
              {stats.multipleRemindersCount}
            </div>
          </div>
          <Bell className="w-8 h-8 text-blue-600" />
        </div>
      </div>

      {/* Total Reminders */}
      <div className="bg-gradient-to-br from-green-50 to-white p-6 border border-green-100 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Tổng lần nhắc</div>
            <div className="text-2xl font-bold text-green-600">
              {stats.totalReminders}
            </div>
          </div>
          <Send className="w-8 h-8 text-green-600" />
        </div>
      </div>
    </div>
  );
};
