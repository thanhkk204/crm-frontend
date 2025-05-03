import type { Dispatch, SetStateAction } from 'react';
import type { TColumnsTable } from './table-type';

export * from './table-type';

export type IPaginationParams = {
  limit?: number;
  page?: number;
};

export type Maybe<T> = T | undefined | null;

// helpers
export type ICalculatorTotalPage = {
  total?: number;
} & IPaginationParams;

export type ISTTParams = {} & IPaginationParams;

export type IToggleValues = {
  value: string;
  array: string[];
};

// hooks
export type useShowHideColumnParameter<T, SR> = {
  nameLocal?: string;
  /** nếu đầu vào là columns: Functions() thì nên dùng useMemo thì sẽ tối ưu hơn */
  columns: TColumnsTable<T, SR>;
  ignoreColumns?: string[];
};

export type useShowHideColumnReturn<T, SR> = {
  hiddenColumns: string[];
  setHiddenColumns: Dispatch<SetStateAction<string[]>>;
  columnsTable: TColumnsTable<T, SR>;
  changeHiddenColumn: (key: string | string[]) => void;
  newShowhideColumns: TColumnsTable<T, SR>;
  locationColumns: string[];
  handleFindLocation: (
    filterColumns: TColumnsTable<T, SR>,
    locationColumns?: string[]
  ) => TColumnsTable<T, SR>;
  handleChangeLocation?: (arr: string[]) => void;
};
