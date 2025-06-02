import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IWorkspaceMember } from '@/types/graphql';
import User from '@/components/ui/user';
import { joinFullName, joinImageApi } from '@/utils/functions';

export const settingsWorkspaceMembersColumns: TColumnsTable<IWorkspaceMember> = [
  { name: 'Name', key: 'name', renderCell: ({ row: { name, avatarUrl } }: any) => (
    <User
      name={joinFullName({
        ...(name ?? {}),
      })}
      src={joinImageApi(avatarUrl)}
    />
  ) },
  { name: 'Email', key: 'email', renderCell: ({ row: { userEmail } }: any) => {
    return userEmail;
  } },
  { name: 'Chức năng', key: 'actions' },
];
