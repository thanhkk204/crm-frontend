import type { Column } from 'react-data-grid';

export type ITableColumnAction<T> = {
  hidden?: boolean;
} & Partial<Column<T, unknown>>;

export type IHiddenColumns<T> = Column<T, unknown> & {
  hidden?: boolean;
};
