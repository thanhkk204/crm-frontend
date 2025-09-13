import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { LeadAssignmentRuleDto } from '@/generated/graphql';
import type { TColumnTableAssignmentRule } from '@/types/columns/assignment-rule';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import { tableColumnAction } from './default';

export const columnTableAssignmentRule = ({ handleDelete, handleForm }: TColumnTableAssignmentRule): TColumnsTable<LeadAssignmentRuleDto> => {
  return [
    {
      name: 'Tên quy tắc',
      key: 'name',
      renderCell: ({ row: { name } }) => {
        return name || '-';
      },
    },

    {
      name: 'Mô tả',
      key: 'description',
      renderCell: ({ row: { description } }) => {
        return description || '-';
      },
    },

    ...tableColumnAction<LeadAssignmentRuleDto>({
      renderCell: ({ row: { id, ...product } }) => {
        return (
          <ActionWapper>
            <ActionEdit values={{ ...product, id }} onClick={handleForm} />
            <ActionDelete values={id} onClick={handleDelete} />
          </ActionWapper>
        );
      },
    }),
  ];
};
