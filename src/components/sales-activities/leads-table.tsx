'use client';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import { columnTableLeads } from '@/configs/columns/sales-activities';
import { useMemo } from 'react';
import ReactTableGridCustom from '../react-table-grid-custom';

type LeadsTableProps = {
  data?: any[];
} & Pick<IColumnTableLeads, 'handleDelete' | 'handleForm'>;

const LeadsTable: FC<LeadsTableProps> = ({ data, handleDelete, handleForm }) => {
  const newColumnTableLeads = useMemo(() => columnTableLeads({ handleDelete, handleForm }), [handleDelete, handleForm]);

  return (
    <ReactTableGridCustom
      data={data}
      columns={newColumnTableLeads}
      total={data?.length}
      hiddenPagination
    />
  );
};

export default LeadsTable;
