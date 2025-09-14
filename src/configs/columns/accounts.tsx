import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import { IconX } from '@tabler/icons-react';
import HoverItem from '@/components/ui/hover-item';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/date/date';

export const columnTableBlockListAccounts = ({
  handleDeleteBlockList,
  loadingBlocklist,
}: {
  handleDeleteBlockList: (id: string) => void;
  loadingBlocklist?: boolean;
}): TColumnsTable<any> => {
  return [
    {
      key: 'handle',
      name: 'Email/Domain',
      renderCell: ({
        row: {
          node: { handle },
        },
      }) => {
        return handle ?? '-';
      },
    },

    {
      key: 'createdAt',
      name: 'Added to blocklist',
      renderCell: ({
        row: {
          node: { createdAt },
        },
      }) => {
        return createdAt ? formatDate(createdAt) : '-';
      },
    },

    {
      key: 'actions',
      name: '',
      width: 30,
      maxWidth: 30,
      renderCell: ({
        row: {
          node: { id },
        },
      }) => {
        return (
          <div className="flex items-center justify-center">
            <HoverItem
              className={cn(
                'rounded p-1 text-333333',
                loadingBlocklist && 'pointer-events-none opacity-50',
              )}
              onClick={() => handleDeleteBlockList(id)}
            >
              <IconX size={20} />
            </HoverItem>
          </div>
        );
      },
    },
  ];
};
