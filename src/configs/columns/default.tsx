'use client';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type {
  IHiddenColumns,
  ITableColumnAction,
  ITableColumnFields,
  ITableColumnSlice,
} from '@/types/columns';
import { get } from 'lodash-es';
import FieldDisplay from '@/components/settings/fields/display/field-display';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';
import { sliceString } from '@/utils/clients/functions';
import { cn } from '@/utils/cn';
import { numberMoneyVND } from '@/utils/functions';

export const hiddenColumns = <T,>({
  hidden,
  ...columns
}: IHiddenColumns<T>): TColumnsTable<T> => {
  if (hidden) {
    return [];
  }
  return [columns];
};

export const renderGroupHeaderColumns = <T,>(
  arrDate: any[],
  arrChild: any[],
): TColumnsTable<T> => {
  return arrDate?.map((column) => {
    return {
      name: column,
      headerCellClass: 'text-center',
      children: arrChild?.map((item) => {
        return {
          key: `${item}${column}`,
          name: item,
          headerCellClass: 'text-center',
        };
      }),
    };
  });
};

export const renderSliceColumns = <T,>({
  key = '',
  maxLength = 30,
  ...props
}: ITableColumnSlice<T>): TColumnsTable<T> => {
  return hiddenColumns<T>({
    key,
    renderCell: ({ row }) => {
      const value = get(row, key);
      return <>{sliceString(value, maxLength)}</>;
    },
    ...props,
  } as IHiddenColumns<T>);
};

export const renderFormatNumberColumns = <T,>({
  key = '',
  renderCell,
  ...props
}: IHiddenColumns<T>): TColumnsTable<T> => {
  return hiddenColumns<T>({
    key,
    renderCell: ({ row }) => {
      const value = get(row, key);
      return <>{numberMoneyVND(value)}</>;
    },
    ...props,
  } as IHiddenColumns<T>);
};

export const tableColumnAction = <T,>({
  headerCellClass,
  hidden,
  ...payload
}: ITableColumnAction<T>): TColumnsTable<T> => {
  return hiddenColumns<T>({
    key: 'actions',
    name: 'partial.function',
    headerCellClass: cn('text-center', headerCellClass),
    ...payload,
  } as IHiddenColumns<T>);
};

export const tableColumnFields = <T,>({
  fields = [],
  objectMetadataItem,
}: ITableColumnFields): TColumnsTable<T> => {
  return fields?.reduce((total, current) => {
    return [
      ...total,
      ...hiddenColumns<T>({
        key: current?.name,
        name: current?.label,
        minWidth: 200,
        renderCell: ({ row: { node } }: any) => {
          const isLabelIdentifier = isLabelIdentifierField({
            fieldMetadataItem: {
              id: current.id,
              name: current.name,
            },
            objectMetadataItem: objectMetadataItem || {
              labelIdentifierFieldMetadataId: '',
            },
          });
          return (
            <FieldDisplay
              isLabelIdentifier={isLabelIdentifier}
              field={current}
              data={node}
              nameSingular={objectMetadataItem?.nameSingular ?? ''}
            />
          );
        },
      }),
    ];
  }, [] as TColumnsTable<T>);
};
