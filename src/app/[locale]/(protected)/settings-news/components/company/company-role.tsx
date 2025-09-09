'use client';
import CardRole from '@/components/core-ui/card-role';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalRole from '@/components/modal/role/modal-role';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { columnsRolePermission } from '@/configs/columns/settings';
import { useGetRolesQuery } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { IconPlus } from '@tabler/icons-react';

export type RolePermissionRow = {
  role: string;
  leads: 'team' | 'all' | 'none' | 'own';
  deals: 'team' | 'all' | 'none' | 'own';
  customers: 'team' | 'all' | 'none' | 'own';
  reports: 'team' | 'all' | 'none' | 'own';
  export: boolean;
};

// eslint-disable-next-line react-refresh/only-export-components
export const fakeRoleData = [
  {
    id: 1,
    title: 'Quản trị viên',
    description: 'Quyền hạn cao nhất, quản lý toàn bộ hệ thống',
    status: 'Hoạt động',
    permissions: {
      leads: 'Tất cả',
      deals: 'Tất cả',
      customers: 'Tất cả',
      reports: 'Tất cả',
    },
    department:
      'Phòng kinh doanh, Phòng Marketing, Phòng Nhân sự, Phòng Công nghệ',
    team: 'Sales Team A, Sales Team B, Marketing Team',
    userCount: 2,
    lastUpdated: '10/1/2025',
  },
  {
    id: 2,
    title: 'Trưởng phòng Sales',
    description: 'Quản lý nhóm sales với quyền hạn mở rộng',
    status: 'Hoạt động',
    permissions: {
      leads: 'Phòng ban',
      deals: 'Phòng ban',
      customers: 'Phòng ban',
      reports: 'Phòng ban',
    },
    department: 'Phòng kinh doanh',
    team: 'Sales Team A, Sales Team B',
    userCount: 3,
    lastUpdated: '8/1/2025',
  },
  {
    id: 3,
    title: 'Nhân viên Marketing',
    description: 'Tập trung vào lead generation và marketing campaigns',
    status: 'Hoạt động',
    permissions: {
      leads: 'Tất cả',
      deals: 'Không có',
      customers: 'Cá nhân',
      reports: 'Cá nhân',
    },
    department: 'Phòng Marketing',
    team: 'Marketing Team',
    userCount: 4,
    lastUpdated: '5/1/2025',
  },
];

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
  const { isOpen, onClose } = useDisclosure();
  const { data: dataRole } = useGetRolesQuery();

  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý vai trò"
        description="Phân quyền và quản lý vai trò người dùng"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button className="button-blue">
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

      <ModalRole open={isOpen} onClose={onClose} />
    </div>
  );
};

export default CompanyRole;
