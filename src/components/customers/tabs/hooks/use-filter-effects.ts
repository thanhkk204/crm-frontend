import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import { debounce } from 'lodash-es';
import { useEffect, useMemo } from 'react';

export const useFilterEffects = (
  filters: CustomerFilters,
  fetchCustomers: (customFilters?: Partial<CustomerFilters>) => void,
  refreshTrigger?: number,
  onDataLoaded?: (totalCount: number) => void,
  totalCount?: number,
  loading?: boolean,
  error?: any,
) => {
  // Debounced filter fetch
  const debouncedFetchFilters = useMemo(
    () =>
      debounce(() => {
        fetchCustomers({
          sortBy: filters.sortBy,
          status: filters.status,
          tier: filters.tier,
          product: filters.product,
          behavior: filters.behavior,
          page: filters.page,
          limit: filters.limit,
          minOrderValue: filters.minOrderValue,
          maxOrderValue: filters.maxOrderValue,
          lastOrderAfter: filters.lastOrderAfter,
          lastOrderBefore: filters.lastOrderBefore,
          joinedAfter: filters.joinedAfter,
          joinedBefore: filters.joinedBefore,
        });
      }, 100),
    [fetchCustomers, filters],
  );

  // Initial fetch
  useEffect(() => {
    console.warn('🎯 Initial fetch triggered');
    fetchCustomers();
  }, [fetchCustomers]);

  // Pass totalCount to parent when data is loaded
  useEffect(() => {
    if (!loading && !error && onDataLoaded && totalCount !== undefined) {
      onDataLoaded(totalCount);
    }
  }, [loading, error, totalCount, onDataLoaded]);

  // Refresh when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      fetchCustomers();
    }
  }, [refreshTrigger, fetchCustomers]);

  // Refetch when filters change (debounced)
  useEffect(() => {
    console.warn('🔄 Filter change detected, refetching...');
    debouncedFetchFilters();
    return () => {
      debouncedFetchFilters.cancel();
    };
  }, [
    filters.sortBy,
    filters.status,
    filters.tier,
    filters.product,
    filters.behavior,
    filters.page,
    filters.limit,
    filters.minOrderValue,
    filters.maxOrderValue,
    filters.lastOrderAfter,
    filters.lastOrderBefore,
    filters.joinedAfter,
    filters.joinedBefore,
    debouncedFetchFilters,
  ]);
};
