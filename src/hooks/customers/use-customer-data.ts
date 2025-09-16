import type { CustomerFilters } from './use-customer-filters';
import type { Customer, CustomerFilterInput } from '@/generated/graphql';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CustomerStatus,
  // CustomerBehaviorType, (no longer exists)
  useGetCustomersWithTiersAndBehaviorsLazyQuery,
} from '@/generated/graphql';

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

  const [getCustomers, { loading, error, data }]
    = useGetCustomersWithTiersAndBehaviorsLazyQuery({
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
  const formatDaysDisplay = useCallback(
    (days: number | null | undefined): string => {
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
    },
    [],
  );

  // Helper function to get behavior display name
  const getBehaviorDisplayName = useCallback(
    (behaviorType?: string): string => {
      switch (behaviorType) {
        case 'NEW_CUSTOMER':
          return 'Khách hàng mới';
        case 'RETAINED_CUSTOMER':
          return 'Khách hàng trung thành';
        case 'GROWING_CUSTOMER':
          return 'Khách hàng tăng trưởng';
        case 'RETURNING_CUSTOMER':
          return 'Khách hàng quay lại';
        case 'CHURNED_CUSTOMER':
          return 'Khách hàng rời bỏ';
        default:
          return 'Chưa phân loại';
      }
    },
    [],
  );

  // Transform raw customer data for display
  const transformCustomerData = useCallback(
    (edges: any[]): CustomerDisplayData[] => {
      if (!edges) {
        return [];
      }
      return edges.map((edge) => {
        const customer = edge.node;
        return {
          ...customer,
          statusDisplay: customer?.status === CustomerStatus.ACTIVE
            ? 'Hoạt động'
            : 'Không hoạt động',
          tierDisplay: customer.tier?.displayName || 'Chưa phân hạng',
          behaviorDisplay: getBehaviorDisplayName(
            customer.behavior?.behaviorType,
          ),
          formattedRevenue: formatCurrency(customer.totalOrderValue),
          formattedAverageRevenue: formatCurrency(customer.averageOrderValue),
          daysSinceLastOrderDisplay: formatDaysDisplay(
            customer.daysSinceLastOrder,
          ),
          lifetimeDaysDisplay: formatDaysDisplay(customer.customerLifetimeDays),
        };
      });
    },
    [formatCurrency, formatDaysDisplay, getBehaviorDisplayName],
  );

  // Convert UI filters to GraphQL filter
  const buildGraphQLFilter = useCallback(
    (filters: CustomerFilters): CustomerFilterInput => {
      const graphqlFilter: CustomerFilterInput = {};

      // Search filter
      if (filters.search) {
        graphqlFilter.search = filters.search;
      }

      // Status filter (array)
      if (filters.status) {
        graphqlFilter.statuses = [filters.status];
      }

      // Tier filter (array)
      if (filters.tier) {
        graphqlFilter.tierConfigIds = [filters.tier];
      }

      // Behavior filter (array)
      if (filters.behavior) {
        graphqlFilter.behaviorConfigIds = [filters.behavior];
      }

      // Product filter (array)
      if (filters.product) {
        graphqlFilter.productIds = [filters.product];
      }

      // Financial filters
      if (filters.minOrderValue || filters.maxOrderValue) {
        graphqlFilter.totalOrderValue = {};
        if (filters.minOrderValue) {
          const min = Number.parseFloat(filters.minOrderValue);
          if (!Number.isNaN(min)) {
            graphqlFilter.totalOrderValue.min = min;
          }
        }
        if (filters.maxOrderValue) {
          const max = Number.parseFloat(filters.maxOrderValue);
          if (!Number.isNaN(max)) {
            graphqlFilter.totalOrderValue.max = max;
          }
        }
      }

      // Last order date filters
      if (filters.lastOrderAfter || filters.lastOrderBefore) {
        graphqlFilter.lastOrderDate = {};
        if (filters.lastOrderAfter) {
          graphqlFilter.lastOrderDate.after = filters.lastOrderAfter;
        }
        if (filters.lastOrderBefore) {
          graphqlFilter.lastOrderDate.before = filters.lastOrderBefore;
        }
      }

      // Joined date filters
      if (filters.joinedAfter || filters.joinedBefore) {
        graphqlFilter.createdAt = {};
        if (filters.joinedAfter) {
          graphqlFilter.createdAt.after = filters.joinedAfter;
        }
        if (filters.joinedBefore) {
          graphqlFilter.createdAt.before = filters.joinedBefore;
        }
      }

      // Sorting
      if (filters.sortBy) {
        // Expecting values like name_asc, name_desc, last_asc, value_desc, created_asc ...
        const [keyRaw, dirRaw] = filters.sortBy.split('_');
        const key = (keyRaw || '').toLowerCase();
        const dir = (dirRaw || '').toLowerCase();
        const sortMapping: Record<string, string> = {
          name: 'lastName',
          created: 'createdAt',
          last: 'lastOrderDate',
          value: 'totalOrderValue',
        };
        const mapped = sortMapping[key as keyof typeof sortMapping];
        if (mapped) {
          graphqlFilter.sort = {
            field: mapped,
            order: dir === 'asc' ? 'ASC' : 'DESC',
          } as any; // 'as any' if Sort type is not imported, otherwise use correct type
        }
      }

      // Pagination
      graphqlFilter.first = filters.limit || 40;

      return graphqlFilter;
    },
    [],
  );

  // Fetch customers with filters
  const fetchCustomers = useCallback(
    async (customFilters?: Partial<CustomerFilters>) => {
      try {
        // Use current filters from ref to avoid stale closure
        const currentFilters = customFilters
          ? { ...filtersRef.current, ...customFilters }
          : filtersRef.current;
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
    },
    [getCustomers, buildGraphQLFilter],
  ); // Remove filters dependency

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
    if (data?.getCustomersWithTiersAndBehaviors) {
      const {
        edges,
        pageInfo: newPageInfo,
        totalCount: newTotalCount,
      } = data.getCustomersWithTiersAndBehaviors;

      // Debug logging
      console.warn('🔍 Customer data received:', {
        customersCount: edges?.length || 0,
        totalCount: newTotalCount,
        pageInfo: newPageInfo,
        rawData: data.getCustomersWithTiersAndBehaviors,
      });

      setCustomers(transformCustomerData(edges));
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
