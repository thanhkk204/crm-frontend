import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionUserConversion from '@/components/table-actions/action-user-conversion';
import ActionWapper from '@/components/table-actions/action-wapper';
import { tableColumnFields } from './default';

export const columnSalesActivities = ({
  fields,
  objectMetadataItem,
  handleDelete,
  handleForm,
  handleFormConversion,
  handleFormDetail,
}: IColumnSalesActivities): TColumnsTable<any> => [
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
          <ActionEye values={row} onClick={handleFormDetail} />
          <ActionEdit values={row} onClick={handleForm} />
          <ActionUserConversion values={row} onClick={handleFormConversion} />
          <ActionDelete values={id as string} onClick={handleDelete} />
        </ActionWapper>
      );
    },
  },
];
