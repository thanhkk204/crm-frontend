import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import { debounce } from 'lodash-es';
import { useCallback, useEffect, useMemo, useState } from 'react';

export const useDebouncedSearch = (
  initialValue: string,
  updateFilter: (key: keyof CustomerFilters, value: string | number) => void,
  fetchCustomers: (customFilters?: Partial<CustomerFilters>) => void,
  delay: number = 400,
) => {
  const [searchInput, setSearchInput] = useState(initialValue);

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        updateFilter('search', value);
        updateFilter('page', 1);
        fetchCustomers({ search: value, page: 1 });
      }, delay),
    [fetchCustomers, updateFilter, delay],
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchInput(value);
      debouncedSearch(value);
    },
    [debouncedSearch],
  );

  const resetSearch = useCallback(() => {
    setSearchInput('');
    debouncedSearch.cancel();
  }, [debouncedSearch]);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // Sync with external changes
  useEffect(() => {
    if (initialValue !== searchInput) {
      setSearchInput(initialValue);
    }
  }, [initialValue]);

  return {
    searchInput,
    handleSearchChange,
    resetSearch,
  };
};
