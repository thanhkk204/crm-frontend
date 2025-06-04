import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { GetConfigVariablesGroupedQuery } from '@/generated/graphql';
import type { IWorkspaceMember } from '@/types/graphql';
import User from '@/components/ui/user';
import { sliceString } from '@/utils/clients/functions';
import { joinFullName, joinImageApi } from '@/utils/functions';

export const settingsWorkspaceMembersColumns: TColumnsTable<IWorkspaceMember> = [

  { name: 'Name', key: 'name', renderCell: ({ row: { name, avatarUrl } }: any) => (
    <User
      name={joinFullName({
        name,
      })}
      src={joinImageApi(avatarUrl)}
    />
  ) },
  { name: 'Email', key: 'email', renderCell: ({ row: { userEmail } }: any) => {
    return userEmail;
  } },
  { name: 'Chức năng', key: 'actions' },
];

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
