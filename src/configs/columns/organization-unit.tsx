import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { OrganizationUnit } from '@/hooks/organization-unit/use-organization-units';
import type { useTranslations } from 'next-intl';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import BadgeStatus from '@/components/ui/badge-status';
import { IconDotsVertical, IconEdit, IconEye, IconTrash } from '@tabler/icons-react';
import Link from 'next/link';

export const columnTableOrganizationUnits = (t: ReturnType<typeof useTranslations>): TColumnsTable<OrganizationUnit> => {
  return [
    {
      key: 'name',
      name: t('table.header.name'),
      width: 200,
      renderCell: ({ row: { name } }) => <div className="font-medium text-gray-900">{name}</div>,
    },
    {
      key: 'email',
      name: t('table.header.email'),
      width: 250,
      renderCell: ({ row: { email, additionalEmails } }) => (
        <div className="text-sm text-gray-600">
          {email || 'N/A'}
          {additionalEmails && additionalEmails.length > 0 && (
            <div className="text-xs text-gray-400" title={additionalEmails.join(', ')}>
              (+
              {additionalEmails.length}
              {' '}
              more)
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'phone',
      name: t('table.header.phone'),
      width: 200,
      renderCell: ({ row: { phone, additionalPhones } }) => (
        <div className="text-sm text-gray-600">
          {phone || 'N/A'}
          {additionalPhones && additionalPhones.length > 0 && (
            <div className="text-xs text-gray-400" title={additionalPhones.join(', ')}>
              (+
              {additionalPhones.length}
              {' '}
              more)
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'website',
      name: t('table.header.website'),
      width: 200,
      renderCell: ({ row: { website } }) =>
        website
          ? (
              <Link href={website} target="_blank" className="text-blue-600 hover:underline truncate" title={website}>
                {website}
              </Link>
            )
          : (
              <div className="text-sm text-gray-600">N/A</div>
            ),
    },
    {
      key: 'headCount',
      name: t('table.header.head_count'),
      width: 120,
      renderCell: ({ row: { headCount } }) => <div className="text-sm text-gray-600">{headCount || 'N/A'}</div>,
    },
    {
      key: 'isActive',
      name: t('table.header.status'),
      width: 120,
      renderCell: ({ row: { isActive } }) => (
        <BadgeStatus className="w-fit" color={isActive ? 'green' : 'red'}>
          {isActive ? t('status.active') : t('status.inactive')}
        </BadgeStatus>
      ),
    },
    {
      name: t('table.header.actions'),
      key: 'actions',
      width: 100,
      renderCell: ({ row }) => (
        <div
          role="button"
          tabIndex={0}
          onClick={e => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation();
            }
          }}
          aria-label="Actions"
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <IconDotsVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={e => e.stopPropagation()}>
                <IconEye className="mr-2 h-4 w-4" />
                {t('actions.view_details')}
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/organization/edit/${row.id}`}>
                  <IconEdit className="mr-2 h-4 w-4" />
                  {t('actions.edit')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={e => e.stopPropagation()}
                className="text-red-600 data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
              >
                <IconTrash className="mr-2 h-4 w-4" />
                {t('actions.delete')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];
};
