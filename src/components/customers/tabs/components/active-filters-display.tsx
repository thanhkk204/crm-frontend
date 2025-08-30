import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import type { IOptionSelect } from '@/types/fields';
import React from 'react';

type ActiveFiltersDisplayProps = {
  filters: CustomerFilters;
  totalCount: number;
  tierOptions: IOptionSelect[];
  statusOptions: IOptionSelect[];
  // behaviorOptions: IOptionSelect[];
  productOptions: IOptionSelect[];
  onResetFilters: () => void;
};

export const ActiveFiltersDisplay: React.FC<ActiveFiltersDisplayProps>
  = React.memo(
    ({
      filters,
      totalCount,
      tierOptions,
      statusOptions,
      // behaviorOptions,
      productOptions,
      onResetFilters,
    }) => {
      const getActiveFiltersDescription = () => {
        const activeFilters = [];

        if (filters.search) {
          activeFilters.push(`tìm kiếm "${filters.search}"`);
        }

        if (filters.tier) {
          const tierOption = tierOptions.find(
            option => option.value === filters.tier,
          );
          const tierName = tierOption?.label || filters.tier;
          activeFilters.push(`hạng ${tierName}`);
        }

        if (filters.status) {
          const statusOption = statusOptions.find(
            option => option.value === filters.status,
          );
          const statusName = statusOption?.label || filters.status;
          activeFilters.push(`trạng thái ${statusName}`);
        }

        // if (filters.behavior) {
        //   const behaviorOption = behaviorOptions.find(option => option.value === filters.behavior);
        //   const behaviorName = behaviorOption?.label || filters.behavior;
        //   activeFilters.push(`hành vi ${behaviorName}`);
        // }

        if (filters.product) {
          const productOption = productOptions.find(
            option => option.value === filters.product,
          );
          const productName = productOption?.label || filters.product;
          activeFilters.push(`sản phẩm ${productName}`);
        }

        if (filters.minOrderValue || filters.maxOrderValue) {
          const minValue = filters.minOrderValue
            ? `từ ${Number(filters.minOrderValue).toLocaleString()}đ`
            : '';
          const maxValue = filters.maxOrderValue
            ? `đến ${Number(filters.maxOrderValue).toLocaleString()}đ`
            : '';
          activeFilters.push(`giá trị đơn hàng ${minValue} ${maxValue}`.trim());
        }

        return activeFilters;
      };

      const activeFilters = getActiveFiltersDescription();
      const hasActiveFilters = activeFilters.length > 0;

      if (!hasActiveFilters) {
        return null;
      }

      return (
        <div
          className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2"
          role="status"
          aria-live="polite"
          aria-label="Thông tin bộ lọc hiện tại"
        >
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-medium">Đang áp dụng bộ lọc:</span>
          <span>
            Hiển thị
            {totalCount.toLocaleString()}
            {' '}
            khách hàng
          </span>
          <span className="text-gray-400" aria-hidden="true">
            •
          </span>
          <span>{activeFilters.join(', ')}</span>
          <button
            type="button"
            onClick={onResetFilters}
            className="ml-auto text-blue-600 hover:text-blue-800 underline text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
            aria-label="Xóa tất cả bộ lọc đang áp dụng"
          >
            Xóa tất cả bộ lọc
          </button>
        </div>
      );
    },
  );
