'use client';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import { columnTableLeads } from '@/configs/columns/leads';
import { useMemo } from 'react';
import ReactTableGridCustom from '../react-table-grid-custom';

export type LeadsTableProps = {
  data?: any[];
  loading?: boolean;
  handleScrollBottom?: any;
} & Pick<
  IColumnSalesActivities,
  | 'handleDelete'
  | 'handleForm'
  | 'fields'
  | 'objectMetadataItem'
  | 'handleFormConversion'
  | 'handleFormDetail'
  | 'handleExportLead'
>;

const LeadsTable: FC<LeadsTableProps> = ({
  data,
  handleDelete,
  handleForm,
  loading,
  handleScrollBottom,
  handleFormConversion,
  handleFormDetail,
  handleExportLead,
}) => {
  const newColumnTableLeads = useMemo(
    () =>
      columnTableLeads({
        handleDelete,
        handleForm,
        handleFormConversion,
        handleFormDetail,
        handleExportLead,
      }),
    [
      handleDelete,
      handleForm,
      handleFormConversion,
      handleFormDetail,
      handleExportLead,
    ],
  );

  return (
    <ReactTableGridCustom
      data={data}
      columns={newColumnTableLeads}
      fetching={loading}
      rowKeyGetter={(row: any) => {
        return row?.node?.id;
      }}
      onScroll={handleScrollBottom}
      rowHeight={80}
      headerRowHeight={50}
    />
  );
};

export default LeadsTable;
