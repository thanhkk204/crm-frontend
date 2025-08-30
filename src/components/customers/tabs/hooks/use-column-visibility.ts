import type {
  ColumnData,
  ColumnVisibility,
} from '../types/customer-list-types';
import { useCallback, useMemo, useState } from 'react';
import {
  columnLabels,
  defaultColumnVisibility,
} from '../constants/filter-options';

export const useColumnVisibility = () => {
  const [visibleColumns, setVisibleColumns] = useState<ColumnVisibility>(
    defaultColumnVisibility,
  );

  const columnData = useMemo(
    (): ColumnData[] =>
      columnLabels.map(({ id, label }) => ({
        id,
        label,
        visible: visibleColumns[id as keyof ColumnVisibility],
      })),
    [visibleColumns],
  );

  const handleToggleColumn = useCallback(
    (columnId: string, visible: boolean) => {
      setVisibleColumns(prev => ({
        ...prev,
        [columnId]: visible,
      }));
    },
    [],
  );

  return {
    visibleColumns,
    columnData,
    handleToggleColumn,
  };
};
