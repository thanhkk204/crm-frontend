import { useDepartmentsForEmployee } from './use-departments-for-employee';

/**
 * Legacy hook for backward compatibility
 * @deprecated Use useDepartmentsForEmployee instead
 */
export const useDepartments = () => {
  const {
    activeDepartmentOptions,
    departments,
    loading,
    error,
    refetch,
    getDepartmentById,
    total,
  } = useDepartmentsForEmployee();

  return {
    departments,
    departmentOptions: activeDepartmentOptions, // Only return active departments for backward compatibility
    loading,
    error,
    refetch,
    getDepartmentById,
    total,
  };
};
