/* eslint-disable react-hooks-extra/no-unnecessary-use-prefix */
'use client';

import { use_DeleteOneDepartmentMutation } from '@/generated/graphql';
import { toast } from 'sonner';

export const useDeleteDepartment = (onSuccess?: () => void) => {
  const [deleteDepartmentMutation, { loading, error }]
    = use_DeleteOneDepartmentMutation({
      onCompleted: () => {
        toast.success('Xóa phòng ban thành công!');
        onSuccess?.();
      },
      onError: (error) => {
        toast.error(`Lỗi khi xóa phòng ban: ${error.message}`);
      },
      // Refetch queries after successful mutation
      refetchQueries: ['_GetAllDepartment'],
    });

  const deleteDepartment = async (departmentId: string) => {
    try {
      const result = await deleteDepartmentMutation({
        variables: {
          deleteOneDepartmentId: departmentId,
        },
      });

      return result.data;
    } catch (error) {
      console.error('Error deleting department:', error);
      throw error;
    }
  };

  return {
    deleteDepartment,
    loading,
    error,
  };
};
