import type { EmployeeFormValues } from '@/components/employees/add-employee-dialog';
import { useMutation } from '@apollo/client';
import { useState } from 'react';
import { toast } from 'sonner';
import { CREATE_EMPLOYEE_WITH_AUTH } from '@/services/graphql/employees/mutations/create-employee';

export const useCreateEmployee = (onSuccess?: () => void) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [createEmployeeMutation, { loading, error }] = useMutation(
    CREATE_EMPLOYEE_WITH_AUTH,
    {
      onCompleted: (data) => {
        console.warn('Create employee data:', data);
        toast.success('Thêm nhân viên thành công!');
        setIsDialogOpen(false);
        onSuccess?.(); // Call refetch function if provided
      },
      onError: (error) => {
        toast.error(`Lỗi khi thêm nhân viên: ${error.message}`);
      },
    },
  );

  const createEmployee = async (values: EmployeeFormValues) => {
    try {
      // Transform form values to GraphQL input
      const input = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone || '',
        jobTitle: values.jobTitle || null,
        salary: values.salary > 0 ? values.salary : null,
        hireDate: values.hireDate ? values.hireDate.toISOString() : null,
        status: values.status,
        employmentType: values.employmentType,
        notes: values.notes || null,
        departmentId: values.departmentId || null,
        level: values.level || null,
        position: values.position || null,
        performance: values.performance || null,
        officialDate: values.officialDate || null,
        // replce with grantAccess returned in employee
        grantAccess: values.grantAccess || null,
        password: values.officialDate || '',
      };
      await createEmployeeMutation({
        variables: { input },
        // Refetch employees list after creating
        refetchQueries: ['EmployeesList'],
      });
    } catch (err) {
      console.error('Error creating employee:', err);
    }
  };

  return {
    createEmployee,
    loading,
    error,
    isDialogOpen,
    setIsDialogOpen,
  };
};
