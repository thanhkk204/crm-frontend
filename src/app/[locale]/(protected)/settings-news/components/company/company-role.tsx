'use client';
import type { Role } from '@/generated/graphql';
import { IconPlus } from '@tabler/icons-react';
import { useCallback } from 'react';
import { toast } from 'sonner';
import CardRole from '@/components/core-ui/card-role';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalRole from '@/components/modal/role/modal-role';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { columnsRolePermission } from '@/configs/columns/settings';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDeleteOneRoleMutation, useGetRolesQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';

export type RolePermissionRow = {
  role: string;
  leads: 'team' | 'all' | 'none' | 'own';
  deals: 'team' | 'all' | 'none' | 'own';
  customers: 'team' | 'all' | 'none' | 'own';
  reports: 'team' | 'all' | 'none' | 'own';
  export: boolean;
};

// eslint-disable-next-line react-refresh/only-export-components
export const fakeRolePermissionRows: RolePermissionRow[] = [
  {
    role: 'Trưởng nhóm Sales',
    leads: 'team',
    deals: 'team',
    customers: 'team',
    reports: 'team',
    export: true,
  },
  {
    role: 'Nhân viên Marketing',
    leads: 'all',
    deals: 'none',
    customers: 'own',
    reports: 'own',
    export: true,
  },
];

const CompanyRole = () => {
  const { isOpen, onClose, handleForm, values } = useInitModal<Role | undefined>(undefined);
  const { data: dataRole } = useGetRolesQuery();
  const { showConfirmModal } = useConfirmModal();
  const [deleteOneRole] = useDeleteOneRoleMutation();
  const handleDelete = useCallback((id: string) => {
    showConfirmModal({
      onSubmit(stop) {
        deleteOneRole({
          refetchQueries: ['GetRoles'],
          variables: {
            roleId: id,
          },
          onCompleted: () => {
            stop();
            toast.success('Xóa vai trò thành công');
          },
        });
      },
    });
  }, [deleteOneRole, showConfirmModal]);

  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý vai trò"
        description="Phân quyền và quản lý vai trò người dùng"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button
            className="button-blue"
            onClick={() => handleForm(undefined)}
          >
            <IconPlus size={16} />
            Thêm vai trò
          </Button>
        </div>
      </TitleWithDescription>
      {/* Search Bar */}
      <div className="flex items-center justify-between gap-2">
        <InputFilter
          placeholder="Tìm kiếm vai trò..."
          classWapper="flex-1 bg-white"
        />
        <SelectField
          options={[
            { label: 'Tất cả', value: 'all' },
            { label: 'Theo phòng ban', value: 'department' },
            { label: 'Theo nhóm', value: 'team' },
          ]}
          selected="all"
          placeholder="Tất cả"
          classWapper="w-auto min-w-[120px]"
        />
      </div>

      {/* Role Cards */}
      <div className="grid grid-cols-3 gap-6">
        {dataRole?.getRoles.map(role => (
          <CardRole
            key={role?.id}
            title={role?.label}
            description={role?.description ?? ''}
            countMember={role?.workspaceMembers?.length ?? 0}
            isEditable={role?.isEditable}
            onEditAction={() => handleForm(role as Role)}
            onDeleteAction={() => handleDelete(role?.id)}
          />
        ))}
      </div>

      <Card className="p-6 space-y-6">
        <TitleWithDescription
          title="Ma trận phân quyền"
          description="Tổng quan quyền hạn của các vai trò"
          classNameTitle="text-base"
        />

        <ReactTableGridCustom
          data={fakeRolePermissionRows}
          columns={columnsRolePermission}
          total={fakeRolePermissionRows.length}
          hiddenPagination
        />
      </Card>

      <ModalRole
        open={isOpen}
        onClose={onClose}
        role={values}
      />
    </div>
  );
};

export default CompanyRole;
