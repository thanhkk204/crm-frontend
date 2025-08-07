'use client';

import type { Column } from 'react-data-grid';
import { Button } from '@/components/shadcn-ui/button';
import { Progress } from '@/components/shadcn-ui/progress';
import { useTranslations } from 'next-intl';
import { FiMoreVertical } from 'react-icons/fi';
import { LuEye } from 'react-icons/lu';

type GetProductPerformanceColumnsProps = {
  onViewDetails?: (product: any) => void;
};

export const GetProductPerformanceColumns = (props?: GetProductPerformanceColumnsProps): Column<any>[] => {
  const t = useTranslations();
  const { onViewDetails } = props || {};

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
            {' '}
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
          <Progress value={Number.parseFloat(row.conversionRate)} className="w-[60%]" />
          <span className="text-sm text-muted-foreground">
            {row.conversionRate}
            %
          </span>
        </div>
      ),
    },
    {
      key: 'actions',
      name: t('order_management.product_tab.actions'),
      width: 200,
      renderCell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onViewDetails?.(row)}
            title="Xem chi tiết"
          >
            <LuEye size={18} className="text-gray-500 cursor-pointer" />
          </Button>
          <Button variant="ghost" size="icon" title="Thêm tùy chọn">
            <FiMoreVertical size={18} className="text-gray-500 cursor-pointer" />
          </Button>
        </div>
      ),
    },
  ];
};
