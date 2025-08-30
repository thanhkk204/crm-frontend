import { useCallback, useState } from 'react';

export type CustomerFilters = {
  search: string;
  sortBy: string;
  status: string;
  tier: string;
  product: string;
  behavior: string;
  // Advanced filters (string for text inputs; Date ISO strings for dates)
  minOrderValue: string;
  maxOrderValue: string;
  lastOrderAfter: string;
  lastOrderBefore: string;
  joinedAfter: string;
  joinedBefore: string;
  page: number;
  limit: number;
};

const initialFilters: CustomerFilters = {
  search: '',
  sortBy: '',
  status: '',
  tier: '',
  product: '',
  behavior: '',
  minOrderValue: '',
  maxOrderValue: '',
  lastOrderAfter: '',
  lastOrderBefore: '',
  joinedAfter: '',
  joinedBefore: '',
  page: 1,
  limit: 20,
};

export const useCustomerFilters = () => {
  const [filters, setFilters] = useState<CustomerFilters>(initialFilters);

  const updateFilter = useCallback(
    (key: keyof CustomerFilters, value: string | number) => {
      setFilters(prev => ({
        ...prev,
        [key]: value,
      }));
    },
    [],
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return {
    filters,
    updateFilter,
    resetFilters,
    hasActiveFilters,
  };
};
