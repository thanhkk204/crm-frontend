'use client';
import type { IColumnTask } from '@/types/columns/task';
import type { FC } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { columnTableTask } from '@/configs/columns/task';
import { isBeforeDate } from '@/utils/date/date';
import { useMemo } from 'react';

type WorkListTableProps = {
  data?: any[];
  loading?: boolean;
  handleScrollBottom?: any;
} & Pick<
  IColumnTask,
  | 'fields'
  | 'handleDelete'
  | 'objectMetadataItem'
  | 'handleFormView'
  | 'handleForm'
>;

const WorkListTable: FC<WorkListTableProps> = ({
  data,
  loading,
  fields,
  objectMetadataItem,
  handleDelete,
  handleFormView,
  handleForm,
  handleScrollBottom,
}) => {
  const newColumnTableWorkManagement = useMemo(() => {
    return columnTableTask({
      fields,
      objectMetadataItem,
      handleDelete,
      handleFormView,
      handleForm,
    });
  }, [fields, objectMetadataItem, handleDelete, handleFormView, handleForm]);

  return (
    <ReactTableGridCustom
      columns={newColumnTableWorkManagement}
      data={data || []}
      rowHeight={80}
      fetching={loading}
      rowClass={(row) => {
        const dueAt = row?.node?.dueAt;
        if (!dueAt) {
          return;
        }
        return isBeforeDate(dueAt, new Date()) ? 'bg-[#fef2f2]' : '';
      }}
      hiddenPagination
      onScroll={handleScrollBottom}
    />
  );
};

export default WorkListTable;
