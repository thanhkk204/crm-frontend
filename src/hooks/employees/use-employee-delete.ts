import { toast } from 'sonner';
import { useDeleteEmployeeMutation } from '@/generated/graphql';

export const useEmployeeDelete = (onSuccess?: () => void) => {
  const [deleteEmployeeMutation, { loading, error }]
    = useDeleteEmployeeMutation({
      onCompleted: (data) => {
        const employeeName = data.deleteEmployee
          ? `${data.deleteEmployee.firstName || ''} ${data.deleteEmployee.lastName || ''}`.trim()
          : 'nhân viên';
        toast.success(`Đã xóa ${employeeName} thành công!`);
        onSuccess?.(); // Call refetch function if provided
      },
      onError: (error) => {
        // Handle different types of errors
        if (error.networkError) {
          toast.error('Lỗi kết nối mạng. Vui lòng thử lại.');
        } else {
          toast.error(`Lỗi khi xóa nhân viên: ${error.message}`);
        }
      },
      // Refetch queries after successful mutation
      refetchQueries: ['EmployeesList'],
      // Handle network errors and retry logic
      errorPolicy: 'all',
    });

  const deleteEmployee = async (employeeId: string) => {
    try {
      // Validation
      if (!employeeId) {
        toast.error('ID nhân viên không hợp lệ');
        throw new Error('Employee ID is required for deletion');
      }

      await deleteEmployeeMutation({
        variables: {
          deleteEmployeeId: employeeId,
        },
      });
    } catch (err) {
      console.error('Error deleting employee:', err);
      throw err; // Re-throw to allow component to handle the error
    }
  };

  return {
    deleteEmployee,
    loading,
    error,
  };
};
