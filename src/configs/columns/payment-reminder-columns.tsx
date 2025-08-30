'use client';

import type { PaymentReminder } from '@/types/payment-reminder';
import type { Column } from 'react-data-grid';
import { Button } from '@/components/shadcn-ui/button';
import { useTranslations } from 'next-intl';
import { FiCheck, FiEye, FiSend } from 'react-icons/fi';

export const GetPaymentReminderColumns = (
  type: 'overdue' | 'due_soon',
): Column<PaymentReminder>[] => {
  const t = useTranslations();
  const columns: Column<PaymentReminder>[] = [
    {
      key: 'orderCode',
      name: t('order_management.payment_reminder_tab.order_code'),
    },
    {
      key: 'customerName',
      name: t('order_management.payment_reminder_tab.customer_name'),
    },
    {
      key: 'product',
      name: t('order_management.payment_reminder_tab.product'),
    },
    {
      key: 'amount',
      name: t('order_management.payment_reminder_tab.amount'),
    },
  ];

  if (type === 'overdue') {
    columns.push({
      key: 'dueDate',
      name: t('order_management.payment_reminder_tab.due_date'),
    });
  } else {
    columns.push({
      key: 'dueDate',
      name: t('order_management.payment_reminder_tab.remaining'),
    });
  }

  columns.push(
    {
      key: 'status',
      name: t('order_management.payment_reminder_tab.status'),
    },
    {
      key: 'actions',
      name: t('order_management.payment_reminder_tab.actions'),
      renderCell: () => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <FiSend size={18} className="text-gray-500 cursor-pointer" />
          </Button>
          <Button variant="ghost" size="icon">
            <FiEye size={18} className="text-gray-500 cursor-pointer" />
          </Button>
          <Button variant="ghost" size="icon">
            <FiCheck size={18} className="text-gray-500 cursor-pointer" />
          </Button>
        </div>
      ),
    },
  );

  return columns;
};
