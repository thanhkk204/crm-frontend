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
