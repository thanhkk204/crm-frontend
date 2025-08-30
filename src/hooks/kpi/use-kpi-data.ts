/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
/* eslint-disable react-hooks/exhaustive-deps */
import type { KpiCategory, KpiFilterInput } from '@/generated/graphql';
import type {
  KpiFilterOptions,
  KpiOverviewData,
  KpiOverviewSummaryData,
  KpiReportData,
  TransformedKpiData,
  TransformedKpiHistoryData,
} from '@/types/kpi';
import {
  useFetchKpiReportLazyQuery,
  useGetListKpisLazyQuery,
} from '@/generated/graphql';
import {
  transformKpiHistory,
  transformKpiNodes,
  transformKpiOverview,
  transformKpiReport,
} from '@/utils/kpi-data-transformers';
import {
  getKpiFilterOptions,
  KPI_CATEGORY_LABELS,
} from '@/utils/kpi-enum-mappings';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type UseKpiDataOptions = {
  autoFetch?: boolean;
  filters?: {
    search?: string;
    category?: string;
    status?: string;
    priority?: string;
  };
};

// Function to build KpiFilterInput from our filters
const buildKpiFilter = (
  filters: UseKpiDataOptions['filters'],
): KpiFilterInput => {
  const filterInput: KpiFilterInput = {};

  // Search filter - search in name and description
  if (filters?.search && filters.search.trim()) {
    filterInput.or = [
      {
        name: {
          ilike: `%${filters.search.trim()}%`,
        },
      },
      {
        description: {
          ilike: `%${filters.search.trim()}%`,
        },
      },
    ];
  }

  // Category filter
  if (filters?.category && filters.category !== 'Tất cả') {
    // Find the category key from the label
    const categoryKey = Object.entries(KPI_CATEGORY_LABELS).find(
      ([, label]) => label === filters.category,
    )?.[0] as KpiCategory;

    if (categoryKey) {
      filterInput.category = {
        eq: categoryKey,
      };
    }
  }

  // Status filter (if needed)
  if (filters?.status && filters.status !== 'Tất cả') {
    filterInput.status = {
      eq: filters.status as any,
    };
  }

  // Priority filter (if needed)
  if (filters?.priority && filters.priority !== 'Tất cả') {
    filterInput.priority = {
      eq: filters.priority as any,
    };
  }

  return filterInput;
};

export type UseKpiDataReturn = {
  // Data
  kpiList: TransformedKpiData[];
  kpiHistory: TransformedKpiHistoryData[];
  kpiOverview: KpiOverviewData[];
  kpiReport: KpiReportData;
  kpiOverviewSummary: KpiOverviewSummaryData;

  // Filter options
  filterOptions: KpiFilterOptions;

  // Loading and error states
  loading: boolean;
  error: string | null;

  // Actions
  fetchKpis: () => void;
  refetch: () => void;

  // Filtered data
  filteredKpiList: TransformedKpiData[];

  // Filter functions
  applyFilters: (filters: UseKpiDataOptions['filters']) => void;
  clearFilters: () => void;
};

export const useKpiData = (
  options: UseKpiDataOptions = {},
): UseKpiDataReturn => {
  const { autoFetch = true, filters: initialFilters = {} } = options;

  // Local state for filters - sync with initialFilters
  const [filters, setFilters] = useState(initialFilters);
  const [error, setError] = useState<string | null>(null);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const filtersRef = useRef(filters);

  // Keep filtersRef updated
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  // Memoized initialFilters to prevent infinite re-renders
  const memoizedInitialFilters = useMemo(
    () => initialFilters,
    [
      initialFilters?.search,
      initialFilters?.category,
      initialFilters?.status,
      initialFilters?.priority,
    ],
  );

  // Update filters when initialFilters change
  useEffect(() => {
    setFilters(memoizedInitialFilters);
  }, [memoizedInitialFilters]);

  // GraphQL query hooks
  const [
    fetchKpisQuery,
    { data, loading: kpiLoading, error: apolloError, refetch },
  ] = useGetListKpisLazyQuery({
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
    onError: (error) => {
      console.error('Error fetching KPIs:', error);
      setError(error.message || 'Có lỗi xảy ra khi tải dữ liệu KPI');
    },
    onCompleted: () => {
      setError(null);
    },
  });

  const [fetchKpiReportQuery, { data: reportData, loading: reportLoading }]
    = useFetchKpiReportLazyQuery({
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
      onError: (error) => {
        console.error('Error fetching KPI report:', error);
        setError(error.message || 'Có lỗi xảy ra khi tải báo cáo KPI');
      },
    });

  // Combined loading state
  const loading = kpiLoading || reportLoading;

  // Transform raw GraphQL data to UI-friendly format
  const transformedData = useMemo(() => {
    if (!data?.kpis?.edges) {
      return {
        kpiList: [],
        kpiHistory: [],
        kpiOverview: [],
        kpiReport: {
          performanceOverview: [],
          performanceByCategory: [],
          detailedAnalysis: {
            topPerformers: [],
            underPerformers: [],
            trends: [],
          },
        },
        kpiOverviewSummary: {
          totalActiveKpi: 0,
          totalAchievedKpi: 0,
          totalWarningKpi: 0,
          totalUnachievedKpi: 0,
        },
      };
    }

    const kpiNodes = data.kpis.edges.map(edge => edge?.node).filter(Boolean);
    const kpiList = transformKpiNodes(kpiNodes);

    return {
      kpiList,
      kpiHistory: transformKpiHistory(kpiList),
      kpiOverview: transformKpiOverview(kpiList),
      kpiReport: transformKpiReport(kpiList),
      kpiOverviewSummary: reportData?.fetchKpiReport || {
        totalActiveKpi: 0,
        totalAchievedKpi: 0,
        totalWarningKpi: 0,
        totalUnachievedKpi: 0,
      },
    };
  }, [data, reportData]);

  // Filter options for UI
  const filterOptions = useMemo(() => getKpiFilterOptions(), []);

  // Stable fetch function that captures current filters
  const stableFetchKpis = useCallback(() => {
    const currentFilter = buildKpiFilter(filtersRef.current);
    fetchKpisQuery({
      variables: {
        filter: currentFilter,
      },
    });
    fetchKpiReportQuery();
  }, [fetchKpisQuery, fetchKpiReportQuery]);

  // Wrapper for external use that includes current filters
  const fetchKpis = useCallback(() => {
    stableFetchKpis();
  }, [stableFetchKpis]);

  // Apply filters function
  const applyFilters = useCallback(
    (newFilters: UseKpiDataOptions['filters']) => {
      setFilters(prev => ({ ...prev, ...newFilters }));
    },
    [],
  );

  // Clear filters function
  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchKpis();
    }
  }, [autoFetch, fetchKpis]);

  // Refetch when filters change with debounce
  useEffect(() => {
    // Skip if no filters are set initially and autoFetch is false
    const hasAnyFilter
      = filters.search || filters.category || filters.status || filters.priority;
    if (!hasAnyFilter && !autoFetch) {
      return;
    }

    // Clear any existing timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Check if search filter exists and has content
    const hasSearchFilter = filters.search && filters.search.trim();

    if (hasSearchFilter) {
      // Debounce search filter
      debounceTimeoutRef.current = setTimeout(() => {
        stableFetchKpis();
      }, 500);
    } else if (hasAnyFilter || autoFetch) {
      // Immediate for other filters or initial load
      stableFetchKpis();
    }

    // Cleanup timeout on unmount
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [
    filters.search,
    filters.category,
    filters.status,
    filters.priority,
    autoFetch,
    stableFetchKpis,
  ]);

  // Handle Apollo errors
  useEffect(() => {
    if (apolloError) {
      setError(apolloError.message || 'Có lỗi xảy ra khi tải dữ liệu KPI');
    }
  }, [apolloError]);

  return {
    // Data
    kpiList: transformedData.kpiList,
    kpiHistory: transformedData.kpiHistory,
    kpiOverview: transformedData.kpiOverview,
    kpiReport: transformedData.kpiReport,
    kpiOverviewSummary: transformedData.kpiOverviewSummary,

    // Filter options
    filterOptions,

    // Loading and error states
    loading,
    error,

    // Actions
    fetchKpis,
    refetch: refetch || (() => {}),

    // Filtered data - now the same as kpiList since filtering happens on backend
    filteredKpiList: transformedData.kpiList,

    // Filter functions
    applyFilters,
    clearFilters,
  };
};
