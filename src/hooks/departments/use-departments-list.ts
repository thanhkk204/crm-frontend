'use client';

import type { DepartmentFilters } from './types';
import { useMemo, useState } from 'react';
import { use_GetAllDepartmentQuery } from '@/generated/graphql';
import { DepartmentStatusEnum } from './types';

export const useDepartmentsList = () => {
  const [filters, setFilters] = useState<DepartmentFilters>({
    status: DepartmentStatusEnum.ACTIVE,
  });
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);

  // Use department-specific query hook
  // Note: Backend doesn't support filtering yet, so we fetch all and filter client-side
  const { data, loading, error, refetch } = use_GetAllDepartmentQuery({
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
  });

  // Extract departments from response
  const departments = useMemo(() => {
    if (!data?._getAllDepartment) {
      return [];
    }
    return data._getAllDepartment;
  }, [data]);

  // Apply client-side filtering (optimized)
  // Note: Backend doesn't support filtering yet, so we filter client-side
  const filteredDepartments = useMemo(() => {
    if (!departments.length) {
      return [];
    }

    let filtered = departments;

    // Apply status filter first (most selective)
    if (filters.status !== undefined) {
      filtered = filtered.filter(dept => dept.status === filters.status);
    }

    // Apply search filter (case-insensitive, searches name and description)
    if (searchText.trim()) {
      const searchLower = searchText.toLowerCase().trim();
      filtered = filtered.filter((dept) => {
        const nameMatch = dept.name.toLowerCase().includes(searchLower);
        const descriptionMatch
          = dept.description?.toLowerCase().includes(searchLower) || false;
        return nameMatch || descriptionMatch;
      });
    }

    return filtered;
  }, [departments, filters.status, searchText]);

  // Paginate results
  const paginatedDepartments = useMemo(() => {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    return filteredDepartments.slice(startIndex, endIndex);
  }, [filteredDepartments, page, limit]);

  // Transform departments for display
  const departmentCards = useMemo(
    () =>
      paginatedDepartments.map(dept => ({
        id: dept.id,
        name: dept.name,
        description: dept.description || 'Không có mô tả',
        manager: dept.manager
          ? `${dept.manager.firstName || ''} ${dept.manager.lastName || ''}`.trim()
          : 'Chưa có trưởng phòng',
        employeeCount: dept.employeeCount || 0,
        isActive: dept.status === DepartmentStatusEnum.ACTIVE,
        status: dept.status,
        budget: dept.budget,
        managerId: dept.managerId,
        employees: dept.employees || [], // Include employees data from backend
      })),
    [paginatedDepartments],
  );

  // Filter change handler
  const handleFilterChange = (newFilters: Partial<DepartmentFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPage(1); // Reset to first page when filters change
  };

  // Clear filters handler
  const clearFilters = () => {
    setFilters({
      status: DepartmentStatusEnum.ACTIVE,
    });
    setSearchText('');
    setPage(1);
  };

  // Check if filters are active
  const hasActiveFilters = useMemo(() => {
    return (
      searchText.trim() !== '' || filters.status !== DepartmentStatusEnum.ACTIVE
    );
  }, [searchText, filters]);

  return {
    // Data
    departments: filteredDepartments,
    departmentCards,
    total: filteredDepartments.length,

    // State
    loading,
    error,
    page,
    limit,
    filters,
    searchText,
    hasActiveFilters,

    // Actions
    setPage,
    setLimit,
    setSearchText,
    handleFilterChange,
    clearFilters,
    refetch,
  };
};
