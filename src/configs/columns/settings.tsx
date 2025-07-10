'use client';
import type { AccountRow } from '@/app/[locale]/(protected)/settings-news/components/user-page';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { GetConfigVariablesGroupedQuery } from '@/generated/graphql';
import ProgressBar from '@/components/design/progress-bar';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';
import BadgeStatus from '@/components/ui/badge-status';

import { SelectorWrapperIcon } from '@/components/ui/selector';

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

export const columnTableEmployee = (): TColumnsTable<any> => [
  {
    key: 'employee',
    name: 'Nhân viên',
    renderCell: ({ row: { employee: { initials, name, email } } }) => {
      return (
        <div className="flex items-center gap-2">
          <SelectorWrapperIcon
            className="size-10 rounded-full bg-muted border-0"
          >
            {initials}
          </SelectorWrapperIcon>

          <TitleWithDescription
            classNameTitle="text-sm"
            title={name}
            description={email}
          />
        </div>
      );
    },
  },
  {
    key: 'position',
    name: 'Vị trí',
  },
  {
    key: 'department',
    name: 'Phòng ban',
  },
  {
    key: 'startDate',
    name: 'Ngày vào',
  },
  {
    key: 'salary',
    name: 'Lương',
  },
  {
    key: 'performance',
    name: 'Hiệu suất',
    renderCell: ({ row: { performance } }) => {
      return (
        <div className="flex flex-col gap-1">
          <TextDescription>
            Tiến độ
            {' '}
            {performance}
            %
          </TextDescription>
          <ProgressBar value={performance} color="blue" />
        </div>
      );
    },
  },
  {
    key: 'status',
    name: 'Trạng thái',
    renderCell: ({ row: { status: { label, color } } }) => {
      return <BadgeStatus className="w-fit" color={color}>{label}</BadgeStatus>;
    },
  },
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
