'use client';

import type { EmployeeFormValues } from '@/components/employees/add-employee-dialog';
import AddEmployeeDialog from '@/components/employees/add-employee-dialog';
import { useDepartmentsForEmployee } from '@/hooks/employees/use-departments-for-employee';

type AddEmployeeDialogWrapperProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: EmployeeFormValues) => void;
  loading?: boolean;
  employee?: any;
  mode?: 'create' | 'edit';
};

const AddEmployeeDialogWrapper = (props: AddEmployeeDialogWrapperProps) => {
  const { activeDepartmentOptions: departmentOptions, getDepartmentById }
    = useDepartmentsForEmployee();

  // Enhanced form submission with validation
  const handleSubmit = (values: EmployeeFormValues) => {
    // Validate department selection if provided
    if (values.departmentId) {
      const department = getDepartmentById(values.departmentId);
      if (!department) {
        console.error('Selected department not found:', values.departmentId);
        // In a real app, you might want to show an error message
      }
    }

    // Call the original onSubmit
    if (props.onSubmit) {
      props.onSubmit(values);
    }
  };
  return (
    <AddEmployeeDialog
      {...props}
      onSubmit={handleSubmit}
      departmentOptions={departmentOptions}
      employee={props.employee}
    />
  );
};

export default AddEmployeeDialogWrapper;
