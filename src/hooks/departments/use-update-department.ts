/* eslint-disable react-hooks-extra/no-unnecessary-use-prefix */
'use client';

import type { DepartmentFormValues } from './types';
import { use_UpdateOneDepartmentMutation } from '@/generated/graphql';
import { toast } from 'sonner';

export const useUpdateDepartment = (onSuccess?: () => void) => {
  const [updateDepartmentMutation, { loading, error }]
    = use_UpdateOneDepartmentMutation({
      onCompleted: () => {
        toast.success('Cập nhật phòng ban thành công!');
        onSuccess?.();
      },
      onError: (error) => {
        toast.error(`Lỗi khi cập nhật phòng ban: ${error.message}`);
      },
      // Refetch queries after successful mutation
      refetchQueries: ['_GetAllDepartment'],
    });

  const updateDepartment = async (
    departmentId: string,
    values: DepartmentFormValues,
  ) => {
    try {
      const result = await updateDepartmentMutation({
        variables: {
          updateOneDepartmentId: departmentId,
          input: {
            name: values.name,
            description: values.description,
            managerId: values.managerId,
            status: values.status,
            budget: values.budget,
          },
        },
      });

      return result.data;
    } catch (error) {
      console.error('Error updating department:', error);
      throw error;
    }
  };

  return {
    updateDepartment,
    loading,
    error,
  };
};
