'use client';

import type {
  DropdownValidationResult,
  EmployeeDropdownOption,
} from '@/types/dropdown-options';
import { useMemo } from 'react';
import { useEmployeesListQuery } from '@/generated/graphql';
import { formatEmployeeOptionLabel } from '@/types/dropdown-options';

/**
 * Hook to fetch employees for manager selection in department forms
 * Returns employees formatted for dropdown/select components
 */
export const useEmployeesForManager = () => {
  // Fetch active employees for manager selection
  const { data, loading, error, refetch } = useEmployeesListQuery({
    variables: {
      filters: {
        status: 'ACTIVE', // Only active employees can be managers
      },
      page: 1,
      limit: 1000, // Get all active employees for selection
    },
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all',
  });

  // Transform employees into dropdown options
  const employeeOptions = useMemo((): EmployeeDropdownOption[] => {
    if (!data?.employeesList?.employees) {
      return [
        {
          value: '',
          label: 'Chọn trưởng phòng',
          ariaLabel: 'Chọn trưởng phòng từ danh sách nhân viên',
        },
      ];
    }

    const employees = data.employeesList.employees;

    const options: EmployeeDropdownOption[] = [
      {
        value: '',
        label: 'Chọn trưởng phòng',
        ariaLabel: 'Chọn trưởng phòng từ danh sách nhân viên',
      }, // Default empty option
    ];

    // Add employee options formatted as "FirstName LastName (EmployeeCode)"
    employees.forEach((employee) => {
      if (employee?.id) {
        const firstName = employee.firstName || '';
        const lastName = employee.lastName || '';
        const employeeCode = employee.employeeCode || '';
        const email = employee.email || '';

        // Use the helper function to format the label
        const displayName = formatEmployeeOptionLabel(
          firstName,
          lastName,
          employeeCode,
          email,
        );
        const fullName = `${firstName} ${lastName}`.trim();

        options.push({
          value: employee.id,
          label: displayName,
          employeeCode,
          email,
          status: employee.status as any, // Cast to handle string vs enum type mismatch
          departmentId: employee.department?.id || undefined,
          fullName: fullName || undefined,
          ariaLabel: `Chọn ${displayName} làm trưởng phòng`,
          disabled: employee.status !== 'ACTIVE',
        });
      }
    });

    // Sort employees alphabetically by display name, with active employees first
    const sortedOptions = options.slice(1).sort((a, b) => {
      // Active employees first
      if (a.disabled !== b.disabled) {
        return a.disabled ? 1 : -1;
      }
      return a.label.localeCompare(b.label);
    });

    // Get the first option (default empty option) safely
    const defaultOption = options[0];
    if (!defaultOption) {
      // This should never happen since we always initialize with at least one option
      throw new Error('Default option is missing from employee options');
    }

    return [defaultOption, ...sortedOptions];
  }, [data]);

  // Get employee details by ID for display purposes
  const getEmployeeById = useMemo(() => {
    return (employeeId: string) => {
      if (!data?.employeesList?.employees || !employeeId) {
        return null;
      }

      return (
        data.employeesList.employees.find(emp => emp?.id === employeeId)
        || null
      );
    };
  }, [data]);

  // Validate manager selection to prevent circular references
  const validateManagerSelection = useMemo(() => {
    return (
      managerId: string,
      departmentId?: string,
    ): DropdownValidationResult => {
      if (!managerId || !departmentId) {
        return { isValid: true };
      }

      const employee = getEmployeeById(managerId);
      if (!employee) {
        return {
          isValid: false,
          error: 'Không tìm thấy nhân viên được chọn',
        };
      }

      // Check if employee is already a manager of another department
      // This would require additional data from the backend to implement fully
      // For now, we'll just validate that the employee exists and is active
      if (employee.status !== 'ACTIVE') {
        return {
          isValid: false,
          error: 'Không thể chọn nhân viên không hoạt động làm trưởng phòng',
        };
      }

      // Additional validation: Check if employee is in a different department
      if (employee.department?.id && employee.department.id !== departmentId) {
        return {
          isValid: true,
          warning: 'Nhân viên này hiện đang thuộc phòng ban khác',
        };
      }

      return { isValid: true };
    };
  }, [getEmployeeById]);

  return {
    employeeOptions,
    employees: data?.employeesList?.employees || [],
    loading,
    error,
    refetch,
    getEmployeeById,
    validateManagerSelection,
    total: data?.employeesList?.total || 0,
  };
};
