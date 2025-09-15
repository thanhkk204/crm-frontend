import type {
  AdvancedFiltersState,
  FilterChip,
} from '../types/customer-list-types';
import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import { format as formatDate } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';

const initialAdvancedFilters: AdvancedFiltersState = {
  minOrderValue: '',
  maxOrderValue: '',
  avgOrderFrom: '',
  avgOrderTo: '',
  dealsCountFrom: '',
  dealsCountTo: '',
  joinedAfter: undefined,
  joinedBefore: undefined,
  lastOrderAfter: undefined,
  lastOrderBefore: undefined,
  noInteractFrom: '',
  noInteractTo: '',
  engagementFrom: '',
  engagementTo: '',
  churnRiskFrom: '',
  churnRiskTo: '',
  upsellFrom: '',
  upsellTo: '',
  vip: false,
  risk: false,
  remarketing: false,
  upcoming: false,
};

export const useAdvancedFilters = (
  filters: CustomerFilters,
  updateFilter: (key: keyof CustomerFilters, value: string | number) => void,
  fetchCustomers: (customFilters?: Partial<CustomerFilters>) => void,
) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [localFilters, setLocalFilters] = useState<AdvancedFiltersState>(
    () => ({
      ...initialAdvancedFilters,
      minOrderValue: filters.minOrderValue,
      maxOrderValue: filters.maxOrderValue,
      lastOrderAfter: filters.lastOrderAfter
        ? new Date(filters.lastOrderAfter)
        : undefined,
      lastOrderBefore: filters.lastOrderBefore
        ? new Date(filters.lastOrderBefore)
        : undefined,
      joinedAfter: filters.joinedAfter
        ? new Date(filters.joinedAfter)
        : undefined,
      joinedBefore: filters.joinedBefore
        ? new Date(filters.joinedBefore)
        : undefined,
    }),
  );

  const updateLocalFilter = useCallback(
    <K extends keyof AdvancedFiltersState>(
      key: K,
      value: AdvancedFiltersState[K],
    ) => {
      setLocalFilters(prev => ({
        ...prev,
        [key]: value,
      }));
    },
    [],
  );

  const applyAdvancedFilters = useCallback(() => {
    updateFilter('minOrderValue', localFilters.minOrderValue || '');
    updateFilter('maxOrderValue', localFilters.maxOrderValue || '');
    updateFilter(
      'lastOrderAfter',
      localFilters.lastOrderAfter
        ? localFilters.lastOrderAfter.toISOString()
        : '',
    );
    updateFilter(
      'lastOrderBefore',
      localFilters.lastOrderBefore
        ? localFilters.lastOrderBefore.toISOString()
        : '',
    );
    updateFilter(
      'joinedAfter',
      localFilters.joinedAfter ? localFilters.joinedAfter.toISOString() : '',
    );
    updateFilter(
      'joinedBefore',
      localFilters.joinedBefore ? localFilters.joinedBefore.toISOString() : '',
    );
    updateFilter('page', 1);

    fetchCustomers({
      minOrderValue: localFilters.minOrderValue,
      maxOrderValue: localFilters.maxOrderValue,
      lastOrderAfter: localFilters.lastOrderAfter
        ? localFilters.lastOrderAfter.toISOString()
        : '',
      lastOrderBefore: localFilters.lastOrderBefore
        ? localFilters.lastOrderBefore.toISOString()
        : '',
      joinedAfter: localFilters.joinedAfter
        ? localFilters.joinedAfter.toISOString()
        : '',
      joinedBefore: localFilters.joinedBefore
        ? localFilters.joinedBefore.toISOString()
        : '',
      page: 1,
    });
  }, [localFilters, updateFilter, fetchCustomers]);

  const resetAdvancedFilters = useCallback(() => {
    setLocalFilters(initialAdvancedFilters);
    updateFilter('minOrderValue', '');
    updateFilter('maxOrderValue', '');
    updateFilter('lastOrderAfter', '');
    updateFilter('lastOrderBefore', '');
    updateFilter('joinedAfter', '');
    updateFilter('joinedBefore', '');
    updateFilter('page', 1);

    fetchCustomers({
      minOrderValue: '',
      maxOrderValue: '',
      lastOrderAfter: '',
      lastOrderBefore: '',
      joinedAfter: '',
      joinedBefore: '',
      page: 1,
    });
  }, [updateFilter, fetchCustomers]);

  const advancedChips = useMemo((): FilterChip[] => {
    const chips: FilterChip[] = [];

    if (filters.minOrderValue || filters.maxOrderValue) {
      const min = filters.minOrderValue
        ? Number(filters.minOrderValue).toLocaleString('vi-VN')
        : '';
      const max = filters.maxOrderValue
        ? Number(filters.maxOrderValue).toLocaleString('vi-VN')
        : '';
      if (min && max) {
        chips.push({
          label: `Tổng giá trị: ₫${min}–₫${max}`,
          value: 'orderValue',
        });
      } else if (min) {
        chips.push({ label: `Tổng giá trị: từ ₫${min}`, value: 'orderValue' });
      } else if (max) {
        chips.push({ label: `Tổng giá trị: đến ₫${max}`, value: 'orderValue' });
      }
    }

    if (filters.lastOrderAfter || filters.lastOrderBefore) {
      const fmt = (iso: string) => formatDate(new Date(iso), 'dd/MM/yyyy');
      const after = filters.lastOrderAfter ? fmt(filters.lastOrderAfter) : '';
      const before = filters.lastOrderBefore
        ? fmt(filters.lastOrderBefore)
        : '';
      if (after && before) {
        chips.push({
          label: `Đơn cuối: ${after} – ${before}`,
          value: 'lastOrder',
        });
      } else if (after) {
        chips.push({ label: `Đơn cuối: sau ${after}`, value: 'lastOrder' });
      } else if (before) {
        chips.push({ label: `Đơn cuối: trước ${before}`, value: 'lastOrder' });
      }
    }

    if (filters.joinedAfter || filters.joinedBefore) {
      const fmt = (iso: string) => formatDate(new Date(iso), 'dd/MM/yyyy');
      const after = filters.joinedAfter ? fmt(filters.joinedAfter) : '';
      const before = filters.joinedBefore ? fmt(filters.joinedBefore) : '';
      if (after && before) {
        chips.push({
          label: `Tham gia: ${after} – ${before}`,
          value: 'joined',
        });
      } else if (after) {
        chips.push({ label: `Tham gia: sau ${after}`, value: 'joined' });
      } else if (before) {
        chips.push({ label: `Tham gia: trước ${before}`, value: 'joined' });
      }
    }

    return chips;
  }, [
    filters.minOrderValue,
    filters.maxOrderValue,
    filters.lastOrderAfter,
    filters.lastOrderBefore,
    filters.joinedAfter,
    filters.joinedBefore,
  ]);

  return {
    showAdvanced,
    setShowAdvanced,
    localFilters,
    updateLocalFilter,
    applyAdvancedFilters,
    resetAdvancedFilters,
    advancedChips,
  };
};
