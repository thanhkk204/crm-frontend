'use client';

import {
  useAddEmployeeToDepartmentMutation,
  useDeleteEmployeeFromDepartmentMutation,
} from '@/generated/graphql';
import { toast } from 'sonner';

export const useDepartmentEmployeeManagement = (onSuccess?: () => void) => {
  // Separate mutations for adding and removing employees
  const [addEmployeeMutation, { loading: addLoading, error: addError }]
    = useAddEmployeeToDepartmentMutation({
      onCompleted: (data) => {
        if (data.addEmployeeToDepartment) {
          toast.success('Đã thêm nhân viên vào phòng ban thành công!');
        }
        onSuccess?.();
      },
      onError: (error) => {
        console.error('Add employee to department error:', error);
        toast.error(`Lỗi khi thêm nhân viên: ${error.message}`);
      },
      // Refetch queries after successful mutation
      refetchQueries: ['_GetAllDepartment', 'EmployeesList'],
      errorPolicy: 'all',
    });

  const [
    removeEmployeeMutation,
    { loading: removeLoading, error: removeError },
  ] = useDeleteEmployeeFromDepartmentMutation({
    onCompleted: (data) => {
      if (data.deleteEmployeeFromDepartment) {
        toast.success('Đã xóa nhân viên khỏi phòng ban thành công!');
      }
      onSuccess?.();
    },
    onError: (error) => {
      console.error('Remove employee from department error:', error);
      toast.error(`Lỗi khi xóa nhân viên: ${error.message}`);
    },
    // Refetch queries after successful mutation
    refetchQueries: ['_GetAllDepartment', 'EmployeesList'],
    errorPolicy: 'all',
  });

  const addEmployeeToDepartment = async (
    departmentId: string,
    employeeId: string,
  ) => {
    try {
      // Validation
      if (!departmentId || !employeeId) {
        toast.error('Thông tin phòng ban và nhân viên không hợp lệ');
        throw new Error('Department ID and Employee ID are required');
      }

      const result = await addEmployeeMutation({
        variables: {
          input: {
            departmentId,
            employeeId,
          },
        },
      });

      return result.data;
    } catch (err) {
      console.error('Error adding employee to department:', err);
      throw err;
    }
  };

  const removeEmployeeFromDepartment = async (
    departmentId: string,
    employeeId: string,
  ) => {
    try {
      // Validation
      if (!departmentId || !employeeId) {
        toast.error('Thông tin phòng ban và nhân viên không hợp lệ');
        throw new Error('Department ID and Employee ID are required');
      }

      const result = await removeEmployeeMutation({
        variables: {
          input: {
            departmentId,
            employeeId,
          },
        },
      });

      return result.data;
    } catch (err) {
      console.error('Error removing employee from department:', err);
      throw err;
    }
  };

  return {
    addEmployeeToDepartment,
    removeEmployeeFromDepartment,
    loading: addLoading || removeLoading, // Combined loading state
    addLoading,
    removeLoading,
    error: addError || removeError, // Combined error state
    addError,
    removeError,
  };
};
