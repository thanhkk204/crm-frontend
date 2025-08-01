'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import BulkActionsAlert from '@/components/order-management/bulk-actions-alert';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import StatCard from '@/components/sales-activities/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { GetPaymentReminderColumns } from '@/configs/columns/payment-reminder-columns';
import { paymentReminderData } from '@/configs/fake-data/payment-reminder-data';
import { get } from 'lodash-es';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FiAlertTriangle, FiBell, FiClock, FiSend } from 'react-icons/fi';

export default function PaymentReminderTab() {
  const t = useTranslations();
  const [selectedRows, setSelectedRows] = useState<Set<string>>(() => new Set());

  const handleSelectedRowsChange = (newSelectedRows: Set<any>) => {
    setSelectedRows(new Set(Array.from(newSelectedRows).map(String)));
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('order_management.payment_reminder_tab.overdue')}
          value="1"
          percentage={0}
          previousValue="1"
          icon={<FiAlertTriangle size={20} />}
          baseColor="red"
        />
        <StatCard
          title={t('order_management.payment_reminder_tab.due_soon')}
          value="0"
          percentage={0}
          previousValue="0"
          icon={<FiClock size={20} />}
          baseColor="yellow"
        />
        <StatCard
          title={t('order_management.payment_reminder_tab.reminded_multiple_times')}
          value="0"
          percentage={0}
          previousValue="0"
          icon={<FiBell size={20} />}
          baseColor="blue"
        />
        <StatCard
          title={t('order_management.payment_reminder_tab.total_reminders')}
          value="0"
          percentage={0}
          previousValue="0"
          icon={<FiSend size={20} />}
          baseColor="green"
        />
      </div>

      {/* Payment Reminder Information */}
      <BulkActionsAlert />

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
