import type { MouseEvent } from 'react';
import type { FieldMetadataItem } from '../graphql';
import type { ViewFilterOperand } from '../views';

export type PlayloadHandleClickObjFilter = {
  field?: FieldMetadataItem;
  shouldShowSubMenu?: boolean;
  e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>;
  subFieldName?: string;
};

export enum ApplyViewFilter {
  FILTER_INPUT = 'FILTER_INPUT',
  FILTER_SUBMEMU = 'FILTER_SUBMEMU',
  FILTER_END = 'FILTER_END',
}

export type IApplyViewFilter = keyof typeof ApplyViewFilter;

export type IApplyOneRecordFilter = {
  id?: string;
  field?: FieldMetadataItem;
  subFieldName?: string | null | undefined;
  value: string;
  displayValue: string;
  recordFilterGroupId?: string;
  displayAvatarUrl?: string;
  operand: ViewFilterOperand;
  positionInRecordFilterGroup?: number | null;
  operands?: ViewFilterOperand[];
  direction?: 'asc' | 'desc';
};

export type ApplyRecordFilterValue = {
  handleClick: (obj: PlayloadHandleClickObjFilter) => void;
  isViewShowFilter: (view: IApplyViewFilter) => boolean;
  handleClearFilter: () => void;
  applyOneRecordFilter?: IApplyOneRecordFilter;
  handleSetApplyRecordFilter: (obj: Partial<IApplyOneRecordFilter>) => void;
  isSort: boolean;
  handleDefaultDirection: () => void;
};
