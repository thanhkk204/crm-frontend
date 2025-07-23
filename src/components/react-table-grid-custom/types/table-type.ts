import type { Dispatch, Key, ReactNode, SetStateAction } from 'react';
import type { ColumnOrColumnGroup, DataGridProps } from 'react-data-grid';
import type { ICalculatorTotalPage, IPaginationParams, Maybe } from '.';

// phân trang table
export type refTablePaginationClient = {
  setConfigSearch: Dispatch<SetStateAction<ISetConfigPagination>>;
  resetPagition: (conditional?: boolean) => void;
} & Required<IPaginationParams>;

export type IObjectDynamic = {
  [key: string]: any;
};

export type IPaginationText = {
  from?: number;
  to?: number;
};
export type ISetConfigPagination = {} & IPaginationParams & IObjectDynamic;
export type IPaginationTextFunc = {} & IPaginationText & Pick<ICalculatorTotalPage, 'total'>;
//

// table
export type IReactTableGridCustom<T = unknown, SR = unknown, K extends Key = Key> = {
  classNameWapperTable?: string;
  classNamePaginationTable?: string;
  hiddenPagination?: boolean;
  hiddenSTT?: boolean;
  data?: T[];
  /** Nếu hàm onChange nên dùng useCallback */
  onChange?: (page: number) => void;
  setConfigPagination?: Dispatch<SetStateAction<ISetConfigPagination>>;
  /** Nếu hàm rowKeyGetter nên dùng useCallback */
  rowKeyGetter?: string | Maybe<(row: NoInfer<T>) => K>;
  hiddenPaginationText?: boolean;
  /** dùng hàm paginationText nên dùng useCallback */
  paginationText?: (obj: IPaginationTextFunc) => ReactNode;
  listPageSize?: number[];
  fetching?: boolean;
  reRender?: boolean;
  rankSTT?: boolean;
  handleScrollBottom?: () => void;
  nextPage?: boolean;
} & Omit<DataGridProps<T, SR, K>, 'rows' | 'rowKeyGetter'> & ICalculatorTotalPage;

export type TColumnsTable<T = unknown, SR = unknown> = readonly ColumnOrColumnGroup<
  NoInfer<T>,
  NoInfer<SR>
>[];
