'use client';

import type { DepartmentDropdownOption } from '@/types/dropdown-options';
import { useMemo } from 'react';
import {
  DepartmentStatusEnum,
  use_GetAllDepartmentQuery,
} from '@/generated/graphql';
import { formatDepartmentOptionLabel } from '@/types/dropdown-options';

/**
 * Hook to fetch departments for employee assignment
 * Returns departments formatted for dropdown/select components
 */
export const useDepartmentsForEmployee = () => {
  // Fetch all departments for employee assignment
  const { data, loading, error, refetch } = use_GetAllDepartmentQuery({
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
  });

  // Transform departments into dropdown options
  const departmentOptions = useMemo((): DepartmentDropdownOption[] => {
    if (!data?._getAllDepartment) {
      return [
        {
          value: '',
          label: 'Chọn phòng ban',
          ariaLabel: 'Chọn phòng ban từ danh sách',
        },
      ];
    }

    const departments = data._getAllDepartment;

    const options: DepartmentDropdownOption[] = [
      {
        value: '',
        label: 'Chọn phòng ban',
        ariaLabel: 'Chọn phòng ban từ danh sách',
      }, // Default empty option
    ];

    // Add active departments first, then inactive ones
    const activeDepartments = departments.filter(
      dept => dept?.status === DepartmentStatusEnum.ACTIVE,
    );
    const inactiveDepartments = departments.filter(
      dept => dept?.status !== DepartmentStatusEnum.ACTIVE,
    );

    // Add active departments
    activeDepartments.forEach((department) => {
      if (department?.id && department?.name) {
        const label = formatDepartmentOptionLabel(
          department.name,
          department.status,
          department.employeeCount || undefined,
        );

        options.push({
          value: department.id,
          label,
          status: department.status,
          managerId: department.managerId || undefined,
          employeeCount: department.employeeCount || undefined,
          isActive: true,
          ariaLabel: `Chọn phòng ban ${department.name}`,
        });
      }
    });

    // Add inactive departments (if any) with indication
    inactiveDepartments.forEach((department) => {
      if (department?.id && department?.name) {
        const label = formatDepartmentOptionLabel(
          department.name,
          department.status,
          department.employeeCount || undefined,
        );

        options.push({
          value: department.id,
          label,
          status: department.status,
          managerId: department.managerId || undefined,
          employeeCount: department.employeeCount || undefined,
          isActive: false,
          disabled: true, // Inactive departments are disabled by default
          ariaLabel: `Phòng ban ${department.name} (không hoạt động)`,
        });
      }
    });

    // Sort active departments alphabetically, keep inactive at the end
    const sortedActiveDepartments = options
      .slice(1, activeDepartments.length + 1)
      .sort((a, b) => a.label.localeCompare(b.label));

    const sortedInactiveDepartments = options
      .slice(activeDepartments.length + 1)
      .sort((a, b) => a.label.localeCompare(b.label));

    return [
      options[0]!, // Keep "Chọn phòng ban" at the top
      ...sortedActiveDepartments,
      ...sortedInactiveDepartments,
    ];
  }, [data]);

  // Get department details by ID for display purposes
  const getDepartmentById = useMemo(() => {
    return (departmentId: string) => {
      if (!data?._getAllDepartment || !departmentId) {
        return null;
      }

      return (
        data._getAllDepartment.find(dept => dept?.id === departmentId) || null
      );
    };
  }, [data]);

  // Get only active departments for filtering
  const activeDepartmentOptions = useMemo(() => {
    return departmentOptions.filter(
      option =>
        option.value === '' || option.status === DepartmentStatusEnum.ACTIVE,
    );
  }, [departmentOptions]);

  return {
    departmentOptions,
    activeDepartmentOptions, // Only active departments
    departments: data?._getAllDepartment || [],
    loading,
    error,
    refetch,
    getDepartmentById,
    total: data?._getAllDepartment?.length || 0,
  };
};
