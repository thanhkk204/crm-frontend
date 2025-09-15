/* eslint-disable react-hooks-extra/no-unnecessary-use-prefix */
'use client';

import type { DepartmentFormValues } from './types';
import { toast } from 'sonner';
import { use_CreateOneDepartmentMutation } from '@/generated/graphql';

export const useCreateDepartment = (onSuccess?: () => void) => {
  const [createDepartmentMutation, { loading, error }]
    = use_CreateOneDepartmentMutation({
      onCompleted: () => {
        toast.success('Tạo phòng ban thành công!');
        onSuccess?.();
      },
      onError: (error) => {
        toast.error(`Lỗi khi tạo phòng ban: ${error.message}`);
      },
      // Refetch queries after successful mutation
      refetchQueries: ['_GetAllDepartment'],
    });

  const createDepartment = async (values: DepartmentFormValues) => {
    try {
      const result = await createDepartmentMutation({
        variables: {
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
      console.error('Error creating department:', error);
      throw error;
    }
  };

  return {
    createDepartment,
    loading,
    error,
  };
};
