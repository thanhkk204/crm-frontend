import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import type {
  ColumnVisibility,
  CustomerTableActionsProps,
} from '../types/customer-list-types';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { createCustomerTableColumns } from '@/configs/columns/customer-table-columns';
import React, { useMemo } from 'react';

type CustomerTableProps = {
  customers: CustomerDisplayData[];
  totalCount: number;
  loading: boolean;
  error: any;
  filters: CustomerFilters;
  visibleColumns: ColumnVisibility;
  tableActions: CustomerTableActionsProps;
  onPageChange: (page: number) => void;
  onRetry: () => void;
};

export const CustomerTable: React.FC<CustomerTableProps> = React.memo(
  ({
    customers,
    totalCount,
    loading,
    error,
    filters,
    visibleColumns,
    tableActions,
    onPageChange,
    onRetry,
  }) => {
    // Create columns with actions and filter by visibility
    const customerTableColumns = useMemo(() => {
      const allColumns = createCustomerTableColumns(tableActions);
      return allColumns.filter((column) => {
        // Always show actions column
        if (column.key === 'actions') {
          return true;
        }

        // Filter based on visibility state
        return visibleColumns[column.key as keyof typeof visibleColumns];
      });
    }, [tableActions, visibleColumns]);

    // Error State
    if (error) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Lỗi khi tải dữ liệu</p>
          <p className="text-red-600 text-sm mt-1">{error.message}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={onRetry}
          >
            Thử lại
          </Button>
        </div>
      );
    }

    // Loading State
    if (loading) {
      return (
        <div
          className="flex items-center justify-center py-8"
          role="status"
          aria-live="polite"
          aria-label="Đang tải dữ liệu khách hàng"
        >
          <div
            className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
            aria-hidden="true"
          >
          </div>
          <span className="ml-2 text-gray-600">Đang tải dữ liệu...</span>
        </div>
      );
    }

    // Table
    return (
      <ReactTableGridCustom
        columns={customerTableColumns}
        data={customers}
        total={totalCount}
        page={filters.page}
        limit={filters.limit}
        onChange={onPageChange}
        rowKeyGetter="id"
      />
    );
  },
);
