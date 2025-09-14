import type {
  EmployeeFilters,
  EmployeeStatusEnum,
  EmploymentTypeEnum,
} from '@/generated/graphql';
import { useCallback, useEffect, useState } from 'react';
import { useEmployeesListLazyQuery } from '@/generated/graphql';

export type EmployeeListFilters = {
  search?: string;
  status?: EmployeeStatusEnum | '' | undefined;
  departmentId?: string;
  employmentType?: EmploymentTypeEnum | '' | undefined;
  managerId?: string;
  companyId?: string;
  workspaceMemberId?: string;
  // New advanced filters
  level?: string;
  position?: string;
  phone?: string;
  jobTitle?: string;
  salaryMin?: number;
  salaryMax?: number;
  performanceMin?: number;
  performanceMax?: number;
  hireDateFrom?: string;
  hireDateTo?: string;
  officialDateFrom?: string;
  officialDateTo?: string;
};

export const useEmployeesList = (initialFilters?: EmployeeListFilters) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<EmployeeListFilters>(
    initialFilters || {},
  );
  const [searchText, setSearchText] = useState('');

  // Convert our UI filters to GraphQL filters
  const getGraphQLFilters = useCallback((): EmployeeFilters => {
    const graphqlFilters: EmployeeFilters = {};

    // Add search/name filter
    if (filters.search && filters.search.trim()) {
      graphqlFilters.name = filters.search.trim();
    }

    if (filters.status) {
      graphqlFilters.status = filters.status as string;
    }

    if (filters.departmentId && filters.departmentId !== '') {
      graphqlFilters.departmentId = filters.departmentId;
    }

    if (filters.employmentType) {
      graphqlFilters.employmentType = filters.employmentType as string;
    }

    return graphqlFilters;
  }, [filters]);

  // Initialize the query
  const [fetchEmployees, { data, loading, error, refetch }]
    = useEmployeesListLazyQuery({
      variables: {
        page,
        limit,
        filters: getGraphQLFilters(),
      },
      fetchPolicy: 'cache-and-network',
    });

  // Handle search text change with debouncing
  useEffect(() => {
    const updateFilters = () => {
      setFilters(prev => ({ ...prev, search: searchText }));
    };

    const timeoutId = setTimeout(updateFilters, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText]);

  // Fetch data when filters, page, or limit changes
  useEffect(() => {
    fetchEmployees({
      variables: {
        page,
        limit,
        filters: getGraphQLFilters(),
      },
    });
  }, [fetchEmployees, page, limit, getGraphQLFilters]);

  // Handle filter changes
  const handleFilterChange = (
    key: keyof EmployeeListFilters,
    value: unknown,
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    // Reset to first page when filters change
    setPage(1);
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({});
    setSearchText('');
    setPage(1);
  };

  // Get the employees and total from the query result
  const allEmployees = data?.employeesList?.employees || [];
  const total = data?.employeesList?.total || 0;

  // No need for client-side filtering since search is done on backend
  const employees = allEmployees;

  return {
    employees,
    total,
    loading,
    error,
    page,
    limit,
    filters,
    searchText,
    setPage,
    setLimit,
    setSearchText,
    handleFilterChange,
    clearFilters,
    refetch,
  };
};
