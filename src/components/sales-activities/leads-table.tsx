'use client';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import { columnTableLeads } from '@/configs/columns/sales-activities';
import { useMemo } from 'react';
import ReactTableGridCustom from '../react-table-grid-custom';

type LeadsTableProps = {
  data?: any[];
  loading?: boolean;
} & Pick<IColumnTableLeads, 'handleDelete' | 'handleForm' | 'fields' | 'objectMetadataItem'>;

const LeadsTable: FC<LeadsTableProps> = ({ data, handleDelete, handleForm, fields, loading, objectMetadataItem }) => {
  const newColumnTableLeads
  = useMemo(() => columnTableLeads({ handleDelete, handleForm, fields, objectMetadataItem }), [handleDelete, handleForm, fields, objectMetadataItem]);

  return (
    <ReactTableGridCustom
      data={data}
      columns={newColumnTableLeads}
      hiddenPagination
      fetching={loading}
      rowKeyGetter={(row: any) => {
        return row?.node?.id;
      }}
    />
  );
};

export default LeadsTable;
