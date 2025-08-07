'use client';

import type { DepartmentFormValues } from '@/components/departments/add-department-dialog';
import AddDepartmentDialog from '@/components/departments/add-department-dialog';
import { useEmployeesForManager } from '@/hooks/departments/use-employees-for-manager';

type AddDepartmentDialogWrapperProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: DepartmentFormValues) => void;
  loading?: boolean;
  department?: any;
  mode?: 'create' | 'edit';
};

/**
 * Wrapper component that provides employee data to the department dialog
 * This allows the department form to have access to employee options for manager selection
 */
const AddDepartmentDialogWrapper = (props: AddDepartmentDialogWrapperProps) => {
  const {
    employeeOptions,
    loading: employeesLoading,
    error: employeesError,
    validateManagerSelection,
  } = useEmployeesForManager();

  // Enhanced form submission with validation
  const handleSubmit = (values: DepartmentFormValues) => {
    // Validate manager selection if provided
    if (values.managerId) {
      const validation = validateManagerSelection(values.managerId);
      if (!validation.isValid) {
        // You could show a toast error here or handle it differently
        console.error('Manager validation failed:', validation.error);
        // For now, we'll still proceed but log the error
        // In a real app, you might want to prevent submission
      }
    }

    // Call the original onSubmit
    if (props.onSubmit) {
      props.onSubmit(values);
    }
  };

  return (
    <AddDepartmentDialog
      {...props}
      onSubmit={handleSubmit}
      employeeOptions={employeeOptions}
      employeesLoading={employeesLoading}
      employeesError={employeesError}
    />
  );
};

export default AddDepartmentDialogWrapper;
