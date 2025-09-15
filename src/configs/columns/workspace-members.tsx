import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { GetWorkspaceInvitationsQuery } from '@/generated/graphql';
import type { ColumnTableInviteByEmail } from '@/types/columns';
import type { IWorkspaceMember } from '@/types/graphql';
import BadgeStatus from '@/components/ui/badge-status';
import HoverItem from '@/components/ui/hover-item';
import { SelectorWithIcon } from '@/components/ui/selector';
import User from '@/components/ui/user';
import { joinFullName, joinImageApi } from '@/utils/functions';
import { IconMail, IconReload, IconTrash } from '@tabler/icons-react';
import { formatDistance } from 'date-fns';

export const columnTableInviteByEmail = ({
  handleResendWorkspaceInvitation,
  loadingSendInvition,
  handleDeleteWorkspaceInvitation,
  loadingDeleteWorkspace,
}: ColumnTableInviteByEmail): TColumnsTable<
  GetWorkspaceInvitationsQuery['findWorkspaceInvitations'][number]
> => {
  return [
    {
      name: 'Email',
      key: 'email',
      renderCell: ({ row: { email } }) => {
        return <SelectorWithIcon icon={<IconMail size={18} />} title={email} />;
      },
    },

    {
      name: 'Expires in',
      key: 'expires_in',
      renderCell: ({ row: { expiresAt } }) => {
        return (
          <BadgeStatus className="w-fit" color="gray">
            {formatDistance(expiresAt, new Date())}
          </BadgeStatus>
        );
      },
    },

    {
      name: '',
      key: 'actions',
      renderCell: ({ row: { id } }) => {
        return (
          <div className="flex items-center justify-center gap-1 w-full">
            <HoverItem
              className="text-999999 rounded"
              disabled={loadingSendInvition}
              onClick={() => handleResendWorkspaceInvitation?.(id)}
            >
              <IconReload size={16} />
            </HoverItem>

            <HoverItem
              className="text-999999 rounded"
              disabled={loadingDeleteWorkspace}
              onClick={() => handleDeleteWorkspaceInvitation?.(id)}
            >
              <IconTrash size={16} />
            </HoverItem>
          </div>
        );
      },
    },
  ];
};

export const columnTableWorkspaceMembers
  = (): TColumnsTable<IWorkspaceMember> => {
    return [
      {
        name: 'Name',
        key: 'name',
        renderCell: ({ row: { name, avatarUrl } }: any) => (
          <User name={joinFullName({ name })} src={joinImageApi(avatarUrl)} />
        ),
      },
      {
        name: 'Email',
        key: 'email',
        renderCell: ({ row: { userEmail } }: any) => {
          return userEmail;
        },
      },
      {
        name: 'Chức năng',
        key: 'actions',
        renderCell: () => {
          return (
            <HoverItem className="text-999999 rounded w-fit">
              <IconTrash size={16} />
            </HoverItem>
          );
        },
      },
    ];
  };
