import type { ColumnData } from '../types/customer-list-types';
import { ColumnToggleDropdown } from '@/components/customers/column-toggle-dropdown';
import TitleWithDescription from '@/components/design/title-with-description';
import React from 'react';

type CustomerTableHeaderProps = {
  totalCount: number;
  customersCount?: number; // Fallback count from actual customers array
  columnData: ColumnData[];
  onToggleColumn: (columnId: string, visible: boolean) => void;
};

export const CustomerTableHeader: React.FC<CustomerTableHeaderProps> = ({
  totalCount,
  customersCount,
  columnData,
  onToggleColumn,
}) => {
  // Use totalCount from server, fallback to customersCount if totalCount is 0
  const displayCount = totalCount > 0 ? totalCount : (customersCount || 0);

  // Debug logging
  console.warn('📊 CustomerTableHeader:', { totalCount, customersCount, displayCount });

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
      <div className="flex items-center gap-2">
        <TitleWithDescription
          title={`Danh sách khách hàng (${displayCount})`}
          headingLevel="h3"
          classNameHeader="[&>h3]:text-base [&>h3]:mb-0"
          className="mb-0"
        />
      </div>

      <React.Suspense fallback={<div className="h-9 w-32 bg-gray-100 rounded animate-pulse" />}>
        <ColumnToggleDropdown
          columns={columnData}
          onToggleColumn={onToggleColumn}
        />
      </React.Suspense>
    </div>
  );
};
