'use client';
import type { JSX, Key, MouseEventHandler } from 'react';
import type { SortColumn } from 'react-data-grid';
import type { IReactTableGridCustom } from './types';
import { rankTopSTT } from '@/configs/rank-stt';
import { cn } from '@/utils/cn';
import { get, orderBy } from 'lodash-es';
import Image from 'next/image';
import { memo, useMemo, useState } from 'react';
import { DataGrid, SelectColumn } from 'react-data-grid';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import Logo from '../ui/logo';

import { LoadingIcon } from './components/icons';
import RenderSortStatus from './components/render-sort-status';
import { STT } from './helpers';
import { useTranslationTable } from './hooks';
import './css/react-table-grid-custom.css';

// const listPageSizeDefault = [50, 100, 200, 500];

const ReactTableGridCustom = <T, SR = unknown, K extends Key = Key>({
  classNamePaginationTable,
  classNameWapperTable,
  hiddenPagination,
  hiddenSTT,
  // eslint-disable-next-line react/no-unstable-default-props
  data = [],
  page,
  limit,
  total = 0,
  onChange,
  columns,
  rowKeyGetter = 'id',
  selectedRows,
  // listPageSize = listPageSizeDefault,
  fetching,
  rankSTT,
  ...spread
}: IReactTableGridCustom<T, SR, K>): JSX.Element => {
  const [sortColumns, setSortColumns] = useState<readonly SortColumn[]>([]);
  const isSelectRow = selectedRows !== undefined;
  const isShowEmpty = total === 0 && data?.length <= 0;

  const columnTranslation = useTranslationTable<T, SR>(columns);

  const newColumns = useMemo(() => {
    const columnsCustom = [...columnTranslation];

    if (isSelectRow) {
      columnsCustom.unshift({
        ...SelectColumn,
        key: 'rdg-select-column-custom',
      });
    }

    if (!hiddenSTT || (!hiddenSTT && page && limit)) {
      columnsCustom.unshift({
        key: 'index',
        name: 'STT',
        width: 80,
        maxWidth: 80,
        cellClass: 'text-center flex items-center justify-center',
        headerCellClass: 'text-center',
        renderCell: ({ rowIdx }) => {
          const stt = STT({ page, limit }, rowIdx);
          if (rankSTT) {
            if (stt <= 3) {
              const currentSrc = rankTopSTT[stt - 1] ?? '';
              return (
                <Image
                  src={currentSrc}
                  alt={`rank-${stt}`}
                  width={32}
                  height={32}
                />
              );
            }
          }
          return stt;
        },
      });
    }
    return columnsCustom;
  }, [hiddenSTT, isSelectRow, page, limit, columnTranslation, rankSTT]);

  const customRowKeyGetter = useMemo(() => {
    return (row: NoInfer<T>): K => {
      if (typeof rowKeyGetter === 'function') {
        return rowKeyGetter(row);
      }
      return get(row, rowKeyGetter as string) as K;
    };
  }, [rowKeyGetter]);

  const sortedRows = useMemo((): readonly T[] => {
    if (sortColumns.length === 0) {
      return data;
    }
    const direction = sortColumns[0]?.direction?.toLocaleLowerCase() as
      | 'desc'
      | 'asc';
    const columnKey = sortColumns[0]?.columnKey;
    return orderBy(data, columnKey, direction);
  }, [data, sortColumns]);

  return (
    <div
      className={cn(
        'wapper_table rounded-md overflow-hidden relative shadow-md',
        classNameWapperTable,
      )}
    >
      <div className="relative wapper_table_empty">
        <DataGrid
          selectedRows={selectedRows}
          rows={sortedRows}
          rowKeyGetter={
            rowKeyGetter && isSelectRow ? customRowKeyGetter : undefined
          }
          columns={newColumns}
          renderers={{
            renderSortStatus: RenderSortStatus,
            renderCheckbox: ({
              checked,
              onChange,
              indeterminate,
              ...props
            }) => {
              const handleChange: MouseEventHandler<HTMLButtonElement> = (
                e,
              ): void => {
                onChange?.(!checked, (e.nativeEvent as MouseEvent).shiftKey);
              };

              return (
                <CheckboxField
                  checked={checked}
                  onClick={handleChange}
                  isIndeterminate={indeterminate}
                  {...props}
                />
              );
            },
          }}
          className="fill-grid before:w-full"
          defaultColumnOptions={{
            minWidth: 150,
            renderCell: ({ column, row }) => {
              const value = get(row, column.key);
              return [null, undefined, ''].includes(value) ? '-' : value;
            },
          }}
          sortColumns={sortColumns}
          onSortColumnsChange={setSortColumns}
          rowHeight={45}
          {...spread}
        />
        {isShowEmpty && (
          <div className="no_result pointer-events-none mt-3 absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 select-none">
            <div className="flex flex-col justify-center items-center gap-2">
              <Logo width={250} height={60} />
            </div>
          </div>
        )}
      </div>

      {/* {!hiddenPagination && (
        <div
          className={cn(
            'flex justify-between items-center flex-wrap wapper_pagination p-[10px] pl-2 mt-auto',
            classNamePaginationTable,
          )}
        >
          <ComboboxTable
            options={listPageSize}
            value={limit}
          />
        </div>
      )} */}

      {fetching && (
        <div className="absolute inset-0 bg-gray-50/45 flex justify-center items-center">
          <div className="border-[2px] rounded-full border-gray-200 shadow-sm">
            <LoadingIcon isSpin className="text-blue-500" />
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(ReactTableGridCustom) as typeof ReactTableGridCustom;
