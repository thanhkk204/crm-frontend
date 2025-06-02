import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { Role } from '@/generated/graphql';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { joinFullName } from '@/utils/functions';
import { IconLock } from '@tabler/icons-react';
import { SidebarIconMapping } from '../sidebar-icon-mapping';

export const columnTableRoles: TColumnsTable<Role> = [
  {
    name: 'Name',
    key: 'name',
    cellClass: 'cursor-pointer',
    renderCell: ({ row: { icon, label } }) => {
      const Icon = icon ? SidebarIconMapping[icon as keyof typeof SidebarIconMapping] : undefined;
      return (
        <div className="flex items-center gap-1 text-sm">
          {Icon && <Icon size={18} />}
          <span>{label}</span>
          <IconLock size={16} color="rgb(179, 179, 179)" />
        </div>
      );
    },
  },

  {
    name: 'Assigned to',
    key: 'assigned_to',
    cellClass: 'cursor-pointer',
    renderCell: ({ row: { workspaceMembers } }) => {
      const count = workspaceMembers?.length || 0;
      const currentUser = workspaceMembers?.[0];
      return (
        <div className="flex items-center gap-4">
          <div className="w-4 h-4 text-center text-xs rounded-full text-[#3b7010] font-medium bg-[#d6f5bc] flex-shrink-0">{currentUser?.name?.firstName?.[0]}</div>
          <span>{count}</span>
        </div>
      );
    },
  },
];

export const columnTableRolesAssignment: TColumnsTable<Role['workspaceMembers'][number]> = [
  {
    key: 'name.firstName',
    name: 'Name',
    renderCell: ({ row: { name } }) => {
      return (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 text-center text-xs rounded-full text-[#3b7010] font-medium bg-[#d6f5bc] flex-shrink-0">{name?.firstName?.[0]}</div>
          <span>{joinFullName({ name })}</span>
        </div>
      );
    },
  },

  {
    key: 'userEmail',
    name: 'Email',
  },
];

export const columnTablePermissions: TColumnsTable<any> = [
  {
    key: 'title',
    name: 'Name',
    renderCell: ({ row: { title, icon } }) => {
      const Icon = icon ? SidebarIconMapping[icon as keyof typeof SidebarIconMapping] : undefined;
      return (
        <div className="flex items-center gap-2">
          {Icon && <Icon size={18} />}
          <span>{title}</span>
        </div>
      );
    },
  },
];

export const columnTablePermissionsSettings: TColumnsTable<any> = [
  {
    key: 'title',
    name: 'Name',
    renderCell: ({ row: { title, icon } }) => {
      const Icon = icon ? SidebarIconMapping[icon as keyof typeof SidebarIconMapping] : undefined;
      return (
        <div className="flex items-center gap-2">
          {Icon && <Icon size={18} />}
          <span>{title}</span>
        </div>
      );
    },
  },

  {
    name: 'Description',
    key: 'description',
  },

  {
    name: '',
    key: 'action',
    width: 50,
    maxWidth: 50,
    minWidth: 50,
    cellClass: 'flex items-center justify-center',
    renderCell: () => {
      return <CheckboxField checked={false} />;
    },
  },
];
