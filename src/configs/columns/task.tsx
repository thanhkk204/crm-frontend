import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTask } from '@/types/columns/task';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionWapper from '@/components/table-actions/action-wapper';
import { tableColumnFields } from './default';

export const columnTableTask = ({
  fields,
  objectMetadataItem,
  handleDelete,
  handleForm,
  handleFormView,
}: IColumnTask): TColumnsTable<any> => [
  ...tableColumnFields<any>({ fields, objectMetadataItem }),
  {
    name: 'Hành động',
    key: 'actions',
    maxWidth: 200,
    width: 200,
    renderCell: ({ row }) => {
      const id = row?.node?.id;
      return (
        <ActionWapper>
          <ActionEye values={row?.node} onClick={handleFormView} />
          <ActionEdit values={row?.node} onClick={handleForm} />
          <ActionDelete values={id as string} onClick={handleDelete} />
        </ActionWapper>
      );
    },
  },
];
