import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IHiddenColumns } from '@/types/columns';

export const testColumns: TColumnsTable<any> = [{
  key: 'hello',
  name: 'Test',
}];

export const hiddenColumns = <T,>({ hidden, ...columns }: IHiddenColumns<T>): TColumnsTable<T> => {
  if (hidden) {
    return [];
  }
  return [columns];
};

export const renderGroupHeaderColumns = <T,>(arrDate: any[], arrChild: any[]): TColumnsTable<T> => {
  return arrDate?.map((column) => {
    return {
      name: column,
      headerCellClass: 'text-center',
      children: arrChild?.map((item) => {
        return { key: `${item}${column}`, name: item, headerCellClass: 'text-center' };
      }),
    };
  });
};
