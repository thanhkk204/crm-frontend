'use client';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import { columnTableLeads } from '@/configs/columns/leads';
import { useMemo } from 'react';
import ReactTableGridCustom from '../react-table-grid-custom';

type LeadsTableProps = {
  data?: any[];
  loading?: boolean;
  hasNextPage?: boolean;
  handleScrollBottom?: () => void;
} & Pick<IColumnSalesActivities, 'handleDelete' | 'handleForm' | 'fields' | 'objectMetadataItem' | 'handleFormConversion' | 'handleFormDetail'>;

const LeadsTable: FC<LeadsTableProps> = ({ data, handleDelete, handleForm, loading, hasNextPage, handleScrollBottom, handleFormConversion, handleFormDetail }) => {
  const newColumnTableLeads
    = useMemo(() => columnTableLeads({ handleDelete, handleForm, handleFormConversion, handleFormDetail }), [handleDelete, handleForm, handleFormConversion, handleFormDetail]);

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
