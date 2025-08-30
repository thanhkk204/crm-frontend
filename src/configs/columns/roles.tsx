import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { Role } from '@/generated/graphql';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import IconMapping from '@/components/ui/icon-mapping';
import { joinFullName } from '@/utils/functions';
import { IconLock } from '@tabler/icons-react';

export const columnTableRoles: TColumnsTable<Role> = [
  {
    name: 'Name',
    key: 'name',
    cellClass: 'cursor-pointer',
    renderCell: ({ row: { icon, label } }) => {
      return (
        <div className="flex items-center gap-1 text-sm">
          <IconMapping icon={icon as any} size={18} />
          <span>{label}</span>
          <IconLock size={16} className="text-deep-army-green" />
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
          {currentUser?.name?.firstName && (
            <AvatarPlaceholder
              className="text-[#3b7010] bg-[#d6f5bc]"
              name={currentUser?.name?.firstName}
            />
          )}
          <span>{count}</span>
        </div>
      );
    },
  },
];

export const columnTableRolesAssignment: TColumnsTable<
  Role['workspaceMembers'][number]
> = [
  {
    key: 'name.firstName',
    name: 'Name',
    renderCell: ({ row: { name } }) => {
      return (
        <div className="flex items-center gap-2">
          <AvatarPlaceholder
            className="text-[#3b7010] bg-[#d6f5bc]"
            name={name?.firstName}
          />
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
      return (
        <div className="flex items-center gap-2">
          <IconMapping icon={icon as any} size={18} />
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
      return (
        <div className="flex items-center gap-2">
          <IconMapping icon={icon as any} size={18} />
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
