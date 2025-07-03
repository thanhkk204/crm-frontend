import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { GetConfigVariablesGroupedQuery } from '@/generated/graphql';
import { sliceString } from '@/utils/clients/functions';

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
