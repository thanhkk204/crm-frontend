'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { GetPaymentReminderColumns } from '@/configs/columns/payment-reminder-columns';
import { paymentReminderData } from '@/configs/fake-data/payment-reminder-data';
import { get } from 'lodash-es';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FiAlertTriangle, FiBell, FiCheck, FiClock, FiInfo, FiMail, FiSend, FiX } from 'react-icons/fi';

export default function PaymentReminderTab() {
  const t = useTranslations();
  const [selectedRows, setSelectedRows] = useState<Set<string>>(() => new Set());

  const handleSelectedRowsChange = (newSelectedRows: Set<any>) => {
    setSelectedRows(new Set(Array.from(newSelectedRows).map(String)));
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="bg-blue-500 rounded-full p-2 flex-shrink-0">
            <FiInfo className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">Quản lý Nhắc thanh toán</h2>
            <p className="text-sm text-blue-700 leading-relaxed">
              Tính năng này giúp bạn tự động gửi nhắc thanh toán đến
              {' '}
              <strong>khách hàng</strong>
              {' '}
              (qua email/SMS) và thông báo cho
              {' '}
              <strong>người phụ trách</strong>
              {' '}
              để theo dõi các đơn hàng chưa thanh toán.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 rounded-full p-2">
              <FiAlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Đơn quá hạn</p>
              <p className="text-2xl font-bold text-red-600">1</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 rounded-full p-2">
              <FiClock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Sắp đến hạn</p>
              <p className="text-2xl font-bold text-yellow-600">0</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 rounded-full p-2">
              <FiBell className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Đã nhắc nhiều lần</p>
              <p className="text-2xl font-bold text-blue-600">0</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 rounded-full p-2">
              <FiSend className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tổng tin nhắc</p>
              <p className="text-2xl font-bold text-green-600">0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-base font-semibold text-blue-900 mb-3">Thao tác hàng loạt</h3>

        <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 rounded-full p-1 flex-shrink-0 mt-0.5">
              <FiInfo className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-blue-900 mb-2">💡 Về tính năng nhắc thanh toán</h4>
              <p className="text-sm text-blue-800 mb-2">
                Khi gửi nhắc thanh toán, hệ thống sẽ tự động gửi thông báo đến cả hai bên:
              </p>
              <ul className="text-sm text-blue-800 space-y-1 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Khách hàng:</strong>
                    {' '}
                    Nhận email/SMS nhắc thanh toán với chi tiết đơn hàng và hướng dẫn thanh toán
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Người phụ trách:</strong>
                    {' '}
                    Nhận thông báo để theo dõi và hỗ trợ khách hàng nếu cần
                  </span>
                </li>
              </ul>
              <p className="text-xs text-blue-600 mt-3">
                💡 Lưu ý: Trước khi gửi nhắc đến khách hàng, hãy kiểm tra khách hàng
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <FiMail className="w-4 h-4 mr-2" />
            Gửi nhắc thanh toán tất cả
          </Button>
          <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
            <FiCheck className="w-4 h-4 mr-2" />
            Đánh dấu đã thanh toán
          </Button>
          <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
            <FiX className="w-4 h-4 mr-2" />
            Xuất danh sách quá hạn
          </Button>
        </div>
      </div>

      {/* Tables */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700">{t('order_management.payment_reminder_tab.overdue_orders')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ReactTableGridCustom<PaymentReminder>
            columns={GetPaymentReminderColumns('overdue')}
            data={paymentReminderData.overdue}
            rowKeyGetter={(row: PaymentReminder) => row.id}
            selectedRows={selectedRows}
            onSelectedRowsChange={handleSelectedRowsChange}
            defaultColumnOptions={{
              renderCell: ({ column, row }) => {
                const value = get(row, column.key);
                return [null, undefined, ''].includes(value as any) ? '-' : value;
              },
            }}
            hiddenSTT={true}
          />
        </CardContent>
      </Card>

      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="text-yellow-700">{t('order_management.payment_reminder_tab.due_soon_orders')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ReactTableGridCustom<PaymentReminder>
            columns={GetPaymentReminderColumns('due_soon')}
            data={paymentReminderData.dueSoon}
            rowKeyGetter={(row: PaymentReminder) => row.id}
            selectedRows={selectedRows}
            onSelectedRowsChange={handleSelectedRowsChange}
            defaultColumnOptions={{
              renderCell: ({ column, row }) => {
                const value = get(row, column.key);
                return [null, undefined, ''].includes(value as any) ? '-' : value;
              },
            }}
            hiddenSTT={true}
          />
        </CardContent>
      </Card>
    </div>
  );
}
