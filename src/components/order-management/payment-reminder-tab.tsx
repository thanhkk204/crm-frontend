'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import StatCard from '@/components/sales-activities/stat-card';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { GetPaymentReminderColumns } from '@/configs/columns/payment-reminder-columns';
import { paymentReminderData } from '@/configs/fake-data/payment-reminder-data';
import { get } from 'lodash-es';
import { useTranslations } from 'next-intl';
import { FiAlertTriangle, FiBell, FiClock, FiSend } from 'react-icons/fi';

export default function PaymentReminderTab() {
  const t = useTranslations();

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

      <Card>
        <CardHeader>
          <CardTitle>{t('order_management.payment_reminder_tab.bulk_actions')}</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Button>
            <FiSend className="mr-2" />
            {t('order_management.payment_reminder_tab.send_all_reminders')}
          </Button>
          <Button variant="secondary">
            <FiBell className="mr-2" />
            {t('order_management.payment_reminder_tab.mark_as_paid')}
          </Button>
          <Button variant="destructive">
            <FiAlertTriangle className="mr-2" />
            {t('order_management.payment_reminder_tab.export_overdue_list')}
          </Button>
        </CardContent>
      </Card>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700">{t('order_management.payment_reminder_tab.overdue_orders')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ReactTableGridCustom<PaymentReminder>
            columns={GetPaymentReminderColumns('overdue')}
            data={paymentReminderData.overdue}
            rowKeyGetter={(row: PaymentReminder) => row.id}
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
