import type { ColumnData } from '@/components/customers/tabs/types/customer-list-types';
import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import type { IOptionSelect } from '@/types/fields';
import React from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { ColumnToggleDropdown } from '@/components/customers/column-toggle-dropdown';
import { sortOptions, statusOptions } from '../constants/filter-options';

type BasicFiltersProps = {
  filters: CustomerFilters;
  searchInput: string;
  tierOptions: IOptionSelect[];
  productOptions: IOptionSelect[];
  loadingProducts: boolean;
  onSearchChange: (value: string) => void;
  onFilterChange: (key: keyof CustomerFilters, value: string) => void;
  onProductFilter: (term: string) => void;
  columnData: ColumnData[];
  onToggleColumn: (columnId: string, visible: boolean) => void;
};

export const BasicFilters: React.FC<BasicFiltersProps> = React.memo(
  ({
    filters,
    searchInput,
    tierOptions,
    productOptions,
    loadingProducts,
    onSearchChange,
    onFilterChange,
    onProductFilter,
    columnData,
    onToggleColumn,
  }) => {
    return (
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-3">
        <InputFilter
          classWapper="w-full col-span-1"
          placeholder="Tìm kiếm khách hàng"
          value={searchInput}
          onChange={e => onSearchChange(e.target.value)}
        />

        <SelectField
          classWapper="w-full"
          options={sortOptions}
          placeholder="Sắp xếp theo tên"
          selected={filters.sortBy}
          onChangeSelected={value =>
            onFilterChange('sortBy', value as string)}
        />

        <SelectField
          classWapper="w-full"
          options={statusOptions}
          placeholder="Tất cả trạng thái"
          selected={filters.status}
          onChangeSelected={value =>
            onFilterChange('status', value as string)}
        />

        <SelectField
          classWapper="w-full"
          options={tierOptions}
          placeholder="Tất cả hạng"
          selected={filters.tier}
          onChangeSelected={value => onFilterChange('tier', value as string)}
        />

        <SelectField
          classWapper="w-full"
          options={productOptions}
          placeholder="Tất cả sản phẩm"
          selected={filters.product}
          onChangeSelected={value =>
            onFilterChange('product', value as string)}
          buttonProps={{ disabled: loadingProducts }}
          handleFilter={(v) => {
            const term = (v || '').trim();
            onProductFilter(term);
          }}
        />

        <React.Suspense
          fallback={
            <div className="h-9 w-32 bg-gray-100 rounded animate-pulse" />
          }
        >
          <ColumnToggleDropdown
            columns={columnData}
            onToggleColumn={onToggleColumn}
          />
        </React.Suspense>
      </div>
    );
  },
);
