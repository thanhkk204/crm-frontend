import type { AdvancedFiltersState } from '../types/customer-list-types';
import React from 'react';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';

type AdvancedFiltersProps = {
  show: boolean;
  filters: AdvancedFiltersState;
  onUpdateFilter: <K extends keyof AdvancedFiltersState>(
    key: K,
    value: AdvancedFiltersState[K],
  ) => void;
  onApply: () => void;
  onReset: () => void;
};

export const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  show,
  filters,
  onUpdateFilter,
  onApply,
  onReset,
}) => {
  if (!show) {
    return null;
  }

  return (
    <Card className="rounded-lg p-3 sm:p-4 lg:p-5 space-y-5 sm:space-y-6">
      {/* Thông tin tài chính */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-gray-100 text-lg">
            $
          </span>
          Thông tin tài chính
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
          <div className="space-y-1">
            <span className="text-sm text-gray-700 font-medium">
              Tổng giá trị (VND)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <InputField
                className="h-10 text-[15px] md:text-base"
                placeholder="Từ"
                value={filters.minOrderValue}
                onChange={e =>
                  onUpdateFilter('minOrderValue', e.target.value)}
              />
              <InputField
                className="h-10 text-[15px] md:text-base"
                placeholder="Đến"
                value={filters.maxOrderValue}
                onChange={e =>
                  onUpdateFilter('maxOrderValue', e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-sm text-gray-700 font-medium">
              Giá trị đơn hàng TB
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <InputField
                className="h-10 text-[15px] md:text-base"
                placeholder="Từ"
                value={filters.avgOrderFrom}
                onChange={e => onUpdateFilter('avgOrderFrom', e.target.value)}
              />
              <InputField
                className="h-10 text-[15px] md:text-base"
                placeholder="Đến"
                value={filters.avgOrderTo}
                onChange={e => onUpdateFilter('avgOrderTo', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bộ lọc thời gian */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-gray-100">
            🗓️
          </span>
          Bộ lọc thời gian
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          <DatePickerV2Field
            label="Ngày tham gia"
            placeholder="Từ"
            labelProps={{ className: 'text-sm font-medium text-gray-700' }}
            selected={filters.joinedAfter}
            onSelect={date =>
              onUpdateFilter('joinedAfter', date || undefined)}
            hiddenTime
            buttonClassName="h-10 text-[15px] md:text-base"
          />
          <DatePickerV2Field
            label="Ngày tham gia"
            labelProps={{ className: 'text-sm font-medium text-gray-700' }}
            selected={filters.joinedBefore}
            onSelect={date =>
              onUpdateFilter('joinedBefore', date || undefined)}
            placeholder="Đến"
            hiddenTime
            buttonClassName="h-10 text-[15px] md:text-base"
          />
          <DatePickerV2Field
            label="Ngày mua hàng cuối"
            labelProps={{ className: 'text-sm font-medium text-gray-700' }}
            placeholder="Từ"
            selected={filters.lastOrderAfter}
            onSelect={date =>
              onUpdateFilter('lastOrderAfter', date || undefined)}
            hiddenTime
            buttonClassName="h-10 text-[15px] md:text-base"
          />
          <DatePickerV2Field
            label="Ngày mua hàng cuối"
            labelProps={{ className: 'text-sm font-medium text-gray-700' }}
            selected={filters.lastOrderBefore}
            onSelect={date =>
              onUpdateFilter('lastOrderBefore', date || undefined)}
            hiddenTime
            placeholder="Đến"
            buttonClassName="h-10 text-[15px] md:text-base"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onReset}>
          Xóa
        </Button>
        <Button onClick={onApply} className="button-blue">
          Áp dụng
        </Button>
      </div>
    </Card>
  );
};
