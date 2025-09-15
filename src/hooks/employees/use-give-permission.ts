import type { GivePermissionValues } from '@/components/employees/give-permission-dialog';
import { GIVE_PERMISSION } from '@/services/graphql/employees/mutations/give-permisstion';
import { useMutation } from '@apollo/client';
import { useState } from 'react';
import { toast } from 'sonner';

export const useGivePermission = (onSuccess?: () => void) => {
  const [isPermisDialogOpen, setIsPermisDialogOpen] = useState(false);

  const [createEmployeeMutation, { loading, error }] = useMutation(
    GIVE_PERMISSION,
    {
      onCompleted: (data) => {
        console.warn('update employee:', data);
        toast.success('Cấp quyền đăng nhập thành công!');
        setIsPermisDialogOpen(false);
        onSuccess?.(); // Call refetch function if provided
      },
      onError: (error) => {
        toast.error(`Lỗi khi cấp quyền nhân viên: ${error.message}`);
      },
    },
  );

  const givePermission = async (values: GivePermissionValues) => {
    try {
      // Transform form values to GraphQL input
      const input = {
        employeeId: values.employeeId,
        password: values.password,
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
    givePermission,
    loading,
    error,
    isPermisDialogOpen,
    setIsPermisDialogOpen,
  };
};
