'use client';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FC } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { columnSalesActivities } from '@/configs/columns/sales-activities';
import { useMemo } from 'react';

type WorkListTableProps = {
  data?: any[];
  loading?: boolean;
} & Pick<IColumnSalesActivities, 'fields' | 'handleDelete' | 'objectMetadataItem'>;

const WorkListTable: FC<WorkListTableProps> = ({ data, loading, fields, objectMetadataItem, handleDelete }) => {
  const newColumnTableWorkManagement = useMemo(() => {
    return columnSalesActivities({ fields, objectMetadataItem, handleDelete });
  }, [fields, objectMetadataItem, handleDelete]);

  return (
    <ReactTableGridCustom
      columns={newColumnTableWorkManagement}
      data={data || []}
      rowHeight={55}
      fetching={loading}
    />
  );
};

export default WorkListTable;
