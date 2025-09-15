import type { EmployeeFormValues } from '@/components/employees/add-employee-dialog';
import { useUpdateEmployeeRecordMutation } from '@/generated/graphql';
import { toast } from 'sonner';

export const useEmployeeUpdate = (onSuccess?: () => void) => {
  const [updateEmployeeMutation, { loading, error }]
    = useUpdateEmployeeRecordMutation({
      onCompleted: () => {
        toast.success('Cập nhật nhân viên thành công!');
        onSuccess?.(); // Call refetch function if provided
      },
      onError: (error) => {
        console.error('GraphQL update error:', error);

        // Handle different types of errors
        if (error.networkError) {
          toast.error('Lỗi kết nối mạng. Vui lòng thử lại.');
        } else if (error.graphQLErrors?.length > 0) {
          toast.error(`Có lỗi xảy ra`);
        } else {
          toast.error(`Lỗi khi cập nhật nhân viên: ${error.message}`);
        }
      },
      // Refetch queries after successful mutation
      refetchQueries: ['EmployeesList'],
      // Handle network errors and retry logic
      errorPolicy: 'all',
    });

  const updateEmployee = async (
    employeeId: string,
    values: EmployeeFormValues,
    originalEmployee?: any,
  ) => {
    try {
      // Validation
      if (!employeeId) {
        toast.error('ID nhân viên không hợp lệ');
        throw new Error('Employee ID is required for update');
      }

      if (!values.firstName || !values.lastName || !values.email) {
        toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
        throw new Error('Required fields are missing');
      }

      // Email validation
      // eslint-disable-next-line regexp/no-super-linear-backtracking
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email)) {
        toast.error('Email không hợp lệ');
        throw new Error('Invalid email format');
      }

      // Transform form values to GraphQL input
      const input: any = {};

      // Only include fields that have changed or are required
      if (values.firstName !== originalEmployee?.firstName) {
        input.firstName = values.firstName;
      }
      if (values.lastName !== originalEmployee?.lastName) {
        input.lastName = values.lastName;
      }
      if (values.email !== originalEmployee?.email) {
        input.email = values.email;
      }
      if (values.phone !== originalEmployee?.phone) {
        input.phone = values.phone || null;
      }
      if (values.jobTitle !== originalEmployee?.jobTitle) {
        input.jobTitle = values.jobTitle || null;
      }
      if (values.salary !== originalEmployee?.salary) {
        input.salary = values.salary > 0 ? values.salary : null;
      }
      if (values.hireDate?.toISOString() !== originalEmployee?.hireDate) {
        input.hireDate = values.hireDate ? values.hireDate.toISOString() : null;
      }
      if (values.status !== originalEmployee?.status) {
        input.status = values.status;
      }
      if (values.employmentType !== originalEmployee?.employmentType) {
        input.employmentType = values.employmentType;
      }
      if (values.notes !== originalEmployee?.notes) {
        input.notes = values.notes || null;
      }
      if (values.departmentId !== originalEmployee?.departmentId) {
        input.departmentId = values.departmentId || null;
      }
      if (values.level !== originalEmployee?.level) {
        input.level = values.level || null;
      }
      if (values.position !== originalEmployee?.position) {
        input.position = values.position || null;
      }
      if (values.performance !== originalEmployee?.performance) {
        input.performance = values.performance || null;
      }
      if (values.officialDate !== originalEmployee?.officialDate) {
        input.officialDate = values.officialDate || null;
      }

      // If no fields have changed, don't make the API call
      if (Object.keys(input).length === 0) {
        toast.success('Không có thay đổi nào để cập nhật');
        return;
      }

      await updateEmployeeMutation({
        variables: {
          input,
          updateEmployeeRecordId: employeeId,
        },
      });
    } catch (err) {
      console.error('Error updating employee:', err);
      throw err; // Re-throw to allow component to handle the error
    }
  };

  return {
    updateEmployee,
    loading,
    error,
  };
};
