'use client';
import type { RolePermissionRow } from '@/app/[locale]/(protected)/settings-news/components/role-page';
import type { AccountRow } from '@/app/[locale]/(protected)/settings-news/components/user-page';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { GetConfigVariablesGroupedQuery } from '@/generated/graphql';
import UserCard from '@/components/core-ui/user-card';
import EmployeeActionsPopover from '@/components/employees/employee-actions-popover';

import BadgeStatus from '@/components/ui/badge-status';

import { EmployeeLevelEnum, EmployeePositionEnum, EmployeeStatusEnum, EmploymentTypeEnum } from '@/generated/graphql';
import { sliceString } from '@/utils/clients/functions';
import { Eye, MoreHorizontal, Pencil, Trash2, Users } from 'lucide-react';

export const adminPanelColumns = (): TColumnsTable<GetConfigVariablesGroupedQuery['getConfigVariablesGrouped']['groups'][number]['variables'][number]> => {
  return [
    {
      key: 'name',
      name: 'Name',
    },

    {
      key: 'description',
      name: 'Description',
    },

    {
      key: 'value',
      name: 'Value',
      width: 150,
      renderCell: ({ row: { value } }) => {
        return <>{sliceString(value, 20)}</>;
      },
    },
  ];
};

export const columnTableEmployee = (handlers?: { onViewDetails?: (employee: any) => void; onEdit?: (employee: any) => void; onDelete?: (employee: any) => void }): TColumnsTable<any> => [
  {
    key: 'employee',
    name: 'Nhân viên',
    width: 250,
    renderCell: ({ row }) => {
      const fullName = `${row.firstName || ''} ${row.lastName || ''}`.trim();
      return (
        <UserCard
          title={fullName || row.employeeCode || 'N/A'}
          description={row.email || 'Chưa có email'}
        />
      );
    },
  },
  {
    key: 'employeeCode',
    name: 'Mã NV',
    width: 120,
    renderCell: ({ row }) => {
      return <span className="font-mono text-sm">{row.employeeCode || 'N/A'}</span>;
    },
  },
  {
    key: 'phone',
    name: 'Số điện thoại',
    width: 140,
    renderCell: ({ row }) => {
      return row.phone
        ? <span className="font-mono text-sm">{row.phone}</span>
        : <span className="text-gray-400 text-sm">Chưa cập nhật</span>;
    },
  },
  {
    key: 'jobTitle',
    name: 'Vị trí công việc',
    width: 150,
    renderCell: ({ row }) => {
      return <span className="text-sm">{row.jobTitle || 'Chưa xác định'}</span>;
    },
  },
  {
    key: 'position',
    name: 'Chức vụ',
    width: 140,
    renderCell: ({ row }) => {
      const positionMap: Record<EmployeePositionEnum, string> = {
        [EmployeePositionEnum.CHAIRMAN]: 'Chủ tịch',
        [EmployeePositionEnum.VICE_CHAIRMAN]: 'Phó chủ tịch',
        [EmployeePositionEnum.GENERAL_DIRECTOR]: 'Tổng giám đốc',
        [EmployeePositionEnum.DIRECTOR]: 'Giám đốc',
        [EmployeePositionEnum.DEPUTY_DIRECTOR]: 'Phó giám đốc',
        [EmployeePositionEnum.CEO]: 'CEO',
        [EmployeePositionEnum.CFO]: 'CFO',
        [EmployeePositionEnum.CTO]: 'CTO',
        [EmployeePositionEnum.COO]: 'COO',
        [EmployeePositionEnum.SENIOR_MANAGER]: 'Trưởng phòng cấp cao',
        [EmployeePositionEnum.MANAGER]: 'Trưởng phòng',
        [EmployeePositionEnum.DEPUTY_MANAGER]: 'Phó phòng',
        [EmployeePositionEnum.SUPERVISOR]: 'Giám sát',
        [EmployeePositionEnum.LEADER]: 'Nhóm trưởng',
        [EmployeePositionEnum.STAFF]: 'Nhân viên',
      };
      return <span className="text-sm">{positionMap[row.position as EmployeePositionEnum] || row.position || 'Chưa xác định'}</span>;
    },
  },
  {
    key: 'department',
    name: 'Phòng ban',
    width: 150,
    renderCell: ({ row }) => {
      return <span className="text-sm">{row.department?.name || 'Chưa phân công'}</span>;
    },
  },
  {
    key: 'status',
    name: 'Trạng thái',
    width: 120,
    renderCell: ({ row }) => {
      const statusMap: Record<EmployeeStatusEnum, { label: string; color: 'green' | 'yellow' | 'gray' | 'red' | 'brown' }> = {
        [EmployeeStatusEnum.ACTIVE]: { label: 'Hoạt động', color: 'green' },
        [EmployeeStatusEnum.INACTIVE]: { label: 'Không hoạt động', color: 'red' },
        [EmployeeStatusEnum.ON_LEAVE]: { label: 'Nghỉ phép', color: 'yellow' },
        [EmployeeStatusEnum.TERMINATED]: { label: 'Đã nghỉ việc', color: 'gray' },
      };
      const status = statusMap[row.status as EmployeeStatusEnum] || { label: row.status, color: 'gray' };
      return <BadgeStatus color={status.color}>{status.label}</BadgeStatus>;
    },
  },
  {
    key: 'level',
    name: 'Cấp bậc',
    width: 100,
    renderCell: ({ row }) => {
      const levelMap: Record<EmployeeLevelEnum, string> = {
        [EmployeeLevelEnum.INTERN]: 'Thực tập',
        [EmployeeLevelEnum.JUNIOR]: 'Junior',
        [EmployeeLevelEnum.SENIOR]: 'Senior',
        [EmployeeLevelEnum.LEAD]: 'Lead',
        [EmployeeLevelEnum.MANAGER]: 'Manager',
        [EmployeeLevelEnum.CEO]: 'CEO',
      };
      return <span className="text-sm">{levelMap[row.level as EmployeeLevelEnum] || row.level || 'Chưa xác định'}</span>;
    },
  },
  {
    key: 'employmentType',
    name: 'Loại hợp đồng',
    width: 130,
    renderCell: ({ row }) => {
      const typeMap: Record<EmploymentTypeEnum, string> = {
        [EmploymentTypeEnum.FULL_TIME]: 'Toàn thời gian',
        [EmploymentTypeEnum.PART_TIME]: 'Bán thời gian',
        [EmploymentTypeEnum.CONTRACT]: 'Hợp đồng',
        [EmploymentTypeEnum.INTERN]: 'Thực tập',
        [EmploymentTypeEnum.FREELANCE]: 'Freelance',
        [EmploymentTypeEnum.CONSULTANT]: 'Tư vấn',
      };
      return <span className="text-sm">{typeMap[row.employmentType as EmploymentTypeEnum] || row.employmentType}</span>;
    },
  },
  {
    key: 'hireDate',
    name: 'Ngày vào',
    width: 110,
    renderCell: ({ row }) => {
      if (!row.hireDate) {
        return <span className="text-gray-400 text-sm">N/A</span>;
      }

      // Handle both ISO date string and Unix timestamp
      const date = typeof row.hireDate === 'string' && row.hireDate.includes('-')
        ? new Date(row.hireDate)
        : new Date(Number.parseInt(row.hireDate));

      return <span className="text-sm">{date.toLocaleDateString('vi-VN')}</span>;
    },
  },
  {
    key: 'officialDate',
    name: 'Ngày chính thức',
    width: 120,
    renderCell: ({ row }) => {
      if (!row.officialDate) {
        return <span className="text-gray-400 text-sm">Chưa xác định</span>;
      }

      // Handle both ISO date string and Unix timestamp
      const date = typeof row.officialDate === 'string' && row.officialDate.includes('-')
        ? new Date(row.officialDate)
        : new Date(Number.parseInt(row.officialDate));

      return <span className="text-sm">{date.toLocaleDateString('vi-VN')}</span>;
    },
  },
  {
    key: 'salary',
    name: 'Lương',
    width: 120,
    renderCell: ({ row }) => {
      // Handle both old format (number) and new format (Currency object)
      const salaryValue = typeof row.salary === 'object' && row.salary?.amountMicros
        ? row.salary.amountMicros / 1000000 // Convert from micros to actual amount
        : row.salary;

      return salaryValue
        ? <span className="text-sm">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(salaryValue)}</span>
        : <span className="text-gray-400 text-sm">Chưa cập nhật</span>;
    },
  },
  {
    key: 'performance',
    name: 'Hiệu suất',
    width: 100,
    renderCell: ({ row }) => {
      return row.performance !== null && row.performance !== undefined
        ? (
            <span className="font-medium text-sm">
              {row.performance}
              %
            </span>
          )
        : <span className="text-gray-400 text-sm">Chưa đánh giá</span>;
    },
  },

  {
    key: 'createdAt',
    name: 'Ngày tạo',
    width: 110,
    renderCell: ({ row }) => {
      if (!row.createdAt) {
        return <span className="text-gray-400 text-sm">N/A</span>;
      }

      // Convert Unix timestamp to date
      const date = new Date(Number.parseInt(row.createdAt));
      return <span className="text-sm">{date.toLocaleDateString('vi-VN')}</span>;
    },
  },
  {
    key: 'updatedAt',
    name: 'Cập nhật lần cuối',
    width: 130,
    renderCell: ({ row }) => {
      if (!row.updatedAt) {
        return <span className="text-gray-400 text-sm">N/A</span>;
      }

      // Convert Unix timestamp to date
      const date = new Date(Number.parseInt(row.updatedAt));
      return <span className="text-sm">{date.toLocaleDateString('vi-VN')}</span>;
    },
  },
  {
    key: 'notes',
    name: 'Ghi chú',
    width: 200,
    renderCell: ({ row }) => {
      return row.notes
        ? <span className="text-sm text-gray-600" title={row.notes}>{sliceString(row.notes, 30)}</span>
        : <span className="text-gray-400 text-sm">Không có ghi chú</span>;
    },
  },
  {
    key: 'actions',
    name: 'Hành động',
    width: 80,
    renderCell: ({ row }: { row: any }) => {
      const handleViewDetails = (employee: any) => {
        handlers?.onViewDetails?.(employee);
      };

      const handleEdit = (employee: any) => {
        handlers?.onEdit?.(employee);
      };

      const handleDelete = (employee: any) => {
        handlers?.onDelete?.(employee);
      };

      const handleTransferPosition = (_employee: any) => {
        // TODO: Implement transfer position functionality
      };

      const handleTransferDepartment = (_employee: any) => {
        // TODO: Implement transfer department functionality
      };

      const handleChangeStatus = (_employee: any) => {
        // TODO: Implement change status functionality
      };

      const handleUpdateOfficialDate = (_employee: any) => {
        // TODO: Implement update official date functionality
      };

      const handleAdjustSalary = (_employee: any) => {
        // TODO: Implement adjust salary functionality
      };

      return (
        <EmployeeActionsPopover
          employee={row}
          onViewDetails={handleViewDetails}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onTransferPosition={handleTransferPosition}
          onTransferDepartment={handleTransferDepartment}
          onChangeStatus={handleChangeStatus}
          onUpdateOfficialDate={handleUpdateOfficialDate}
          onAdjustSalary={handleAdjustSalary}
        />
      );
    },
  } as any,
];

export type TeamTableRow = {
  name: string;
  description: string;
  department: string;
  leader: string;
  members: number;
  status: { label: string; color: string };
  createdAt: string;
};

export const columnTableTeam = (): TColumnsTable<TeamTableRow> => [
  {
    key: 'name',
    name: 'Tên team',
    renderCell: ({ row: { name, description } }) => (
      <div className="flex flex-col">
        <span className="font-medium text-sm">{name}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
    ),
  },
  {
    key: 'department',
    name: 'Phòng ban',
  },
  {
    key: 'leader',
    name: 'Team leader',
  },
  {
    key: 'members',
    name: 'Thành viên',
    renderCell: ({ row: { members } }) => (
      <div className="flex items-center gap-1">
        <Users size={16} className="text-muted-foreground" />
        <span>
          {members}
          {' '}
          người
        </span>
      </div>
    ),
  },
  {
    key: 'status',
    name: 'Trạng thái',
    renderCell: ({ row: { status } }) => (
      <BadgeStatus className="w-fit" color={status.color as any}>{status.label}</BadgeStatus>
    ),
  },
  {
    key: 'createdAt',
    name: 'Ngày tạo',
  },
  {
    key: 'actions',
    name: 'Thao tác',
    width: 80,
    renderCell: () => (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Eye size={16} className="cursor-pointer hover:text-primary" />
        <Pencil size={16} className="cursor-pointer hover:text-primary" />
        <Trash2 size={16} className="cursor-pointer hover:text-destructive" />
      </div>
    ),
  },
];

export const columnTableAccount = (): TColumnsTable<AccountRow> => [
  {
    key: 'user',
    name: 'Người dùng',
    renderCell: ({ row: { user } }) => (
      <div>
        <div className="font-medium text-sm">{user.name}</div>
        <div className="text-xs text-muted-foreground">{user.email}</div>
        <div className="text-xs text-muted-foreground">{user.username}</div>
      </div>
    ),
  },
  {
    key: 'role',
    name: 'Vai trò',
    renderCell: ({ row: { role } }) => (
      <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-900 text-xs font-medium">{role}</span>
    ),
  },
  {
    key: 'department',
    name: 'Phòng ban/Team',
    renderCell: ({ row: { department, team } }) => (
      <div>
        <div className="font-medium text-xs">{department}</div>
        <div className="text-xs text-muted-foreground">{team}</div>
      </div>
    ),
  },
  {
    key: 'status',
    name: 'Trạng thái',
    renderCell: ({ row: { status } }) => (
      <BadgeStatus className="w-fit" color={status.color as any}>{status.label}</BadgeStatus>
    ),
  },
  {
    key: 'lastLogin',
    name: 'Đăng nhập cuối',
  },
  {
    key: 'twoFA',
    name: '2FA',
    renderCell: ({ row: { twoFA } }) => (
      <span className={`px-2 py-1 w-fit rounded-full text-xs font-medium flex items-center gap-1 ${twoFA.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {twoFA.enabled ? '🛡️' : '🛡️'}
        {' '}
        {twoFA.label}
      </span>
    ),
  },
  {
    key: 'actions',
    name: 'Thao tác',
    width: 60,
    renderCell: () => (
      <div className="flex items-center justify-center">
        <MoreHorizontal size={18} className="cursor-pointer" />
      </div>
    ),
  },
];

export const columnsRolePermission: TColumnsTable<RolePermissionRow> = [
  {
    key: 'role',
    name: 'Vai trò',
    renderCell: ({ row }) => <span className="font-medium">{row.role}</span>,
  },
  {
    key: 'leads',
    name: 'Leads',
    renderCell: ({ row }) => (
      <span className={`px-3 py-1 rounded-full text-xs font-medium
        ${row.leads === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-blue-900'}`}
      >
        {row.leads}
      </span>
    ),
  },
  {
    key: 'deals',
    name: 'Deals',
    renderCell: ({ row }) => (
      <span className={`px-3 py-1 rounded-full text-xs font-medium
        ${row.deals === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-blue-900'}`}
      >
        {row.deals}
      </span>
    ),
  },
  {
    key: 'customers',
    name: 'Khách hàng',
    renderCell: ({ row }) => (
      <span className={`px-3 py-1 rounded-full text-xs font-medium
        ${row.customers === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-blue-900'}`}
      >
        {row.customers}
      </span>
    ),
  },
  {
    key: 'reports',
    name: 'Báo cáo',
    renderCell: ({ row }) => (
      <span className={`px-3 py-1 rounded-full text-xs font-medium
        ${row.reports === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-blue-900'}`}
      >
        {row.reports}
      </span>
    ),
  },
  {
    key: 'export',
    name: 'Xuất dữ liệu',
    renderCell: ({ row }) =>
      row.export
        ? (
            <span className="text-green-600 text-xl">✔️</span>
          )
        : (
            <span className="text-gray-400 text-xl">✖️</span>
          ),
    width: 60,
  },
];
