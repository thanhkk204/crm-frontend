'use client';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import { columnSalesActivities } from '@/configs/columns/sales-activities';
import { useMemo } from 'react';
import ReactTableGridCustom from '../react-table-grid-custom';

type LeadsTableProps = {
  data?: any[];
  loading?: boolean;
  hasNextPage?: boolean;
  handleScrollBottom?: () => void;
} & Pick<IColumnSalesActivities, 'handleDelete' | 'handleForm' | 'fields' | 'objectMetadataItem'>;

const LeadsTable: FC<LeadsTableProps> = ({ data, handleDelete, handleForm, fields, loading, objectMetadataItem, hasNextPage, handleScrollBottom }) => {
  const newColumnTableLeads
  = useMemo(() => columnSalesActivities({ handleDelete, handleForm, fields, objectMetadataItem }), [handleDelete, handleForm, fields, objectMetadataItem]);

  return (
    <ReactTableGridCustom
      data={data}
      columns={newColumnTableLeads}
      hiddenPagination
      fetching={loading}
      rowKeyGetter={(row: any) => {
        return row?.node?.id;
      }}
      nextPage={hasNextPage}
      handleScrollBottom={handleScrollBottom}
    />
  );
};

export default LeadsTable;
