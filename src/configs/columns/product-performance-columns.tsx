'use client';

import type { Column } from 'react-data-grid';
import { useTranslations } from 'next-intl';
import { Progress } from '@/components/shadcn-ui/progress';

export const GetProductPerformanceColumns = (): Column<any>[] => {
  const t = useTranslations();

  return [
    {
      key: 'productName',
      name: t('order_management.product_tab.product'),
      renderCell: ({ row }) => (
        <div>
          <p className="font-medium">{row.productName}</p>
          <p className="text-sm text-muted-foreground">
            {row.productCode}
            {' '}
            •
            {row.productType}
          </p>
        </div>
      ),
    },
    { key: 'orders', name: t('order_management.product_tab.orders') },
    { key: 'sold', name: t('order_management.product_tab.sold') },
    { key: 'revenue', name: t('order_management.product_tab.revenue') },
    {
      key: 'conversionRate',
      name: t('order_management.product_tab.conversion_rate_short'),
      renderCell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Progress
            value={Number.parseFloat(row.conversionRate)}
            className="w-[60%]"
          />
          <span className="text-sm text-muted-foreground">
            {row.conversionRate}
            %
          </span>
        </div>
      ),
    },
  ];
};
