import type { Customer, CustomerFilterInput } from '@/generated/graphql';
import type { CustomerFilters } from './use-customer-filters';
import {

  CustomerBehaviorType,
  PersonState,

  useGetCustomersLazyQuery,
} from '@/generated/graphql';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// Extended customer type for UI display
export type CustomerDisplayData = {
  // Helper properties for display
  statusDisplay: string;
  tierDisplay: string;
  behaviorDisplay: string;
  formattedRevenue: string;
  formattedAverageRevenue: string;
  daysSinceLastOrderDisplay: string;
  lifetimeDaysDisplay: string;
} & Customer;

export const useCustomerData = (filters: CustomerFilters) => {
  const [customers, setCustomers] = useState<CustomerDisplayData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageInfo, setPageInfo] = useState<{
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor?: string | null;
    endCursor?: string | null;
  }>({
    hasNextPage: false,
    hasPreviousPage: false,
    startCursor: null,
    endCursor: null,
  });

  // Use ref to store current filters to avoid stale closure
  const filtersRef = useRef(filters);

  // Update ref when filters change
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const [getCustomers, { loading, error, data }] = useGetCustomersLazyQuery({
    errorPolicy: 'all',
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'no-cache',
  });

  // Helper function to format currency
  const formatCurrency = useCallback((amount: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0,
    }).format(amount);
  }, []);

  // Helper function to format days display
  const formatDaysDisplay = useCallback((days: number | null | undefined): string => {
    if (!days) {
      return 'Chưa có dữ liệu';
    }
    if (days < 0) {
      return 'Chưa có dữ liệu';
    }
    if (days === 0) {
      return 'Hôm nay';
    }
    if (days === 1) {
      return '1 ngày';
    }
    if (days < 30) {
      return `${days} ngày`;
    }
    if (days < 365) {
      return `${Math.floor(days / 30)} tháng`;
    }
    return `${Math.floor(days / 365)} năm`;
  }, []);

  // Transform raw customer data for display
  const transformCustomerData = useCallback((rawCustomers: Customer[]): CustomerDisplayData[] => {
    return rawCustomers.map(customer => ({
      ...customer,
      statusDisplay: customer.currentBehavior?.isActive ? 'Hoạt động' : 'Không hoạt động',
      tierDisplay: customer.currentTier?.displayName || 'Chưa phân hạng',
      // eslint-disable-next-line ts/no-use-before-define
      behaviorDisplay: getBehaviorDisplayName(customer.currentBehavior?.behaviorType),
      formattedRevenue: formatCurrency(customer.totalOrderValue),
      formattedAverageRevenue: formatCurrency(customer.averageOrderValue),
      daysSinceLastOrderDisplay: formatDaysDisplay(customer.daysSinceLastOrder),
      lifetimeDaysDisplay: formatDaysDisplay(customer.customerLifetimeDays),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formatCurrency, formatDaysDisplay]);

  // Helper function to get behavior display name
  const getBehaviorDisplayName = useCallback((behaviorType?: CustomerBehaviorType): string => {
    switch (behaviorType) {
      case CustomerBehaviorType.NEW_CUSTOMER:
        return 'Khách hàng mới';
      case CustomerBehaviorType.RETAINED_CUSTOMER:
        return 'Khách hàng trung thành';
      case CustomerBehaviorType.GROWING_CUSTOMER:
        return 'Khách hàng tăng trưởng';
      case CustomerBehaviorType.RETURNING_CUSTOMER:
        return 'Khách hàng quay lại';
      case CustomerBehaviorType.CHURNED_CUSTOMER:
        return 'Khách hàng rời bỏ';
      default:
        return 'Chưa phân loại';
    }
  }, []);

  // Convert UI filters to GraphQL filter
  const buildGraphQLFilter = useCallback((filters: CustomerFilters): CustomerFilterInput => {
    const graphqlFilter: CustomerFilterInput = {};

    // Search filter - direct mapping
    if (filters.search) {
      graphqlFilter.search = filters.search;
    }

    // Status filter - direct mapping to PersonState
    if (filters.status) {
      const upper = (filters.status || '').toUpperCase() as keyof typeof PersonState;
      if (upper && PersonState[upper]) {
        graphqlFilter.status = PersonState[upper];
      } else {
        console.warn(`Unknown status filter (expects PersonState): ${filters.status}`);
      }
    }

    // Tier filter - use tierName (single)
    if (filters.tier) {
      graphqlFilter.tierName = filters.tier;
    }

    // Explicit behavior filter (takes precedence over status if both provided)
    if (filters.behavior) {
      try {
        graphqlFilter.behaviorType = filters.behavior as unknown as CustomerBehaviorType;
        // eslint-disable-next-line unused-imports/no-unused-vars
      } catch (_) {
        // ignore invalid behavior values
      }
    }

    // Product filter - use productId (string)
    if (filters.product) {
      graphqlFilter.productId = filters.product;
    }

    // Advanced filters - map only existing backend fields
    // Financial filters
    if (filters.minOrderValue) {
      const val = Number.parseFloat(filters.minOrderValue);
      if (!Number.isNaN(val)) {
        graphqlFilter.minOrderValue = val;
      }
    }
    if (filters.maxOrderValue) {
      const val = Number.parseFloat(filters.maxOrderValue);
      if (!Number.isNaN(val)) {
        graphqlFilter.maxOrderValue = val;
      }
    }

    // Last order date filters (ISO strings)
    if (filters.lastOrderAfter) {
      graphqlFilter.lastOrderAfter = filters.lastOrderAfter as unknown as string;
    }
    if (filters.lastOrderBefore) {
      graphqlFilter.lastOrderBefore = filters.lastOrderBefore as unknown as string;
    }

    // Joined date filters (ISO strings) - map to createdAfter/createdBefore
    if (filters.joinedAfter) {
      graphqlFilter.createdAfter = filters.joinedAfter as unknown as string;
    }
    if (filters.joinedBefore) {
      graphqlFilter.createdBefore = filters.joinedBefore as unknown as string;
    }

    if (filters.sortBy) {
      // Expecting values like name_asc, name_desc, last_asc, value_desc, created_asc ...
      const [keyRaw, dirRaw] = filters.sortBy.split('_');
      const key = (keyRaw || '').toLowerCase();
      const dir = (dirRaw || '').toLowerCase();
      const sortMapping: Record<string, string> = {
        name: 'fullName',
        created: 'createdAt',
        last: 'lastOrderDate',
        value: 'totalOrderValue',
      };
      const mapped = sortMapping[key as keyof typeof sortMapping];
      if (mapped) {
        graphqlFilter.sortBy = mapped;
        graphqlFilter.sortOrder = dir === 'asc' ? 'ASC' : 'DESC';
      }
    }

    // Default pagination
    graphqlFilter.first = 20;

    return graphqlFilter;
  }, []);

  // Fetch customers with filters
  const fetchCustomers = useCallback(async (customFilters?: Partial<CustomerFilters>) => {
    try {
      // Use current filters from ref to avoid stale closure
      const currentFilters = customFilters ? { ...filtersRef.current, ...customFilters } : filtersRef.current;
      const graphqlFilter = buildGraphQLFilter(currentFilters);

      // Update pagination filter
      graphqlFilter.first = currentFilters.limit;

      console.warn('🚀 Fetching customers with filter:', graphqlFilter);

      await getCustomers({
        variables: { filter: graphqlFilter },
      });
    } catch (err) {
      console.error('Error fetching customers:', err);
    }
  }, [getCustomers, buildGraphQLFilter]); // Remove filters dependency

  // Initial fetch on mount
  useEffect(() => {
    console.warn('🏁 useCustomerData mounted, triggering initial fetch');
    fetchCustomers();
  }, [fetchCustomers]);

  // Load more data for pagination
  const loadMore = useCallback(async () => {
    if (!pageInfo.hasNextPage || !pageInfo.endCursor) {
      return;
    }

    try {
      await getCustomers({
        variables: {
          filter: {
            first: 20,
            after: pageInfo.endCursor,
          },
        },
      });
    } catch (err) {
      console.error('Error loading more customers:', err);
    }
  }, [getCustomers, pageInfo]);

  // Update state when data changes
  useMemo(() => {
    if (data?.getCustomers) {
      const { customers: rawCustomers, pageInfo: newPageInfo, totalCount: newTotalCount } = data.getCustomers;

      // Debug logging
      console.warn('🔍 Customer data received:', {
        customersCount: rawCustomers?.length || 0,
        totalCount: newTotalCount,
        pageInfo: newPageInfo,
        rawData: data.getCustomers,
      });

      setCustomers(transformCustomerData(rawCustomers));
      setPageInfo({
        hasNextPage: newPageInfo?.hasNextPage || false,
        hasPreviousPage: newPageInfo?.hasPreviousPage || false,
        startCursor: newPageInfo?.startCursor,
        endCursor: newPageInfo?.endCursor,
      });
      setTotalCount(newTotalCount || 0);
    }
  }, [data, transformCustomerData]);

  return {
    customers,
    totalCount,
    pageInfo,
    loading,
    error,
    fetchCustomers,
    loadMore,
    refetch: () => fetchCustomers(),
  };
};
