'use client';
import type { ApplyRecordFilterValue, IApplyOneRecordFilter, IApplyViewFilter, PlayloadHandleClickObjFilter } from '@/types/fields/apply-record-filter';
import type { ViewFilterOperand } from '@/types/views';
import type { FC, PropsWithChildren } from 'react';
import { ApplyViewFilter } from '@/types/fields/apply-record-filter';
import { getRecordFilterOperands } from '@/utils/multiple-objects/get-record-filter-operands';
import { isUndefined } from '@sniptt/guards';
import { createContext, use, useCallback, useMemo, useState } from 'react';

const ApplyOneRecordFilterContext = createContext<ApplyRecordFilterValue>({
  isViewShowFilter: () => false,
  handleClearFilter: () => { },
  handleClick: () => { },
  handleSetApplyRecordFilter: () => {},
});

type ApplyOneRecordFilterProviderProps = PropsWithChildren;

const ApplyOneRecordFilterProvider: FC<ApplyOneRecordFilterProviderProps> = ({ children }) => {
  const [applyOneRecordFilter, setApplyOneRecordFilter] = useState<IApplyOneRecordFilter>();
  const [viewFilter, setViewFilter] = useState<IApplyViewFilter>(ApplyViewFilter.FILTER_INPUT);

  const isViewShowFilter = useCallback((view: IApplyViewFilter) => {
    return viewFilter === view;
  }, [viewFilter]);

  const handleSetApplyRecordFilter = useCallback((obj: Partial<IApplyOneRecordFilter>) => {
    setApplyOneRecordFilter({
      ...(applyOneRecordFilter ?? {}),
      ...obj,
    } as IApplyOneRecordFilter);
  }, [applyOneRecordFilter]);

  const handleSetViewFilter = useCallback((shouldShowSubMenu?: boolean) => {
    const typeView: IApplyViewFilter
      = isUndefined(shouldShowSubMenu)
        ? ApplyViewFilter.FILTER_INPUT
        : shouldShowSubMenu
          ? ApplyViewFilter.FILTER_SUBMEMU
          : ApplyViewFilter.FILTER_END;
    setViewFilter(typeView);
  }, []);

  const handleClick = useCallback(({ e, field, subFieldName, shouldShowSubMenu }: PlayloadHandleClickObjFilter) => {
    handleSetViewFilter(shouldShowSubMenu);

    let operands: ViewFilterOperand[] = [];
    if (!shouldShowSubMenu) {
      operands = getRecordFilterOperands({
        filterType: field?.type as any,
        subFieldName,
      }) || [];
    }

    handleSetApplyRecordFilter({
      field,
      ...(!shouldShowSubMenu && {
        subFieldName,
        operands,
        operand: operands?.[0],
      }),
    });
    e?.preventDefault();
  }, [handleSetViewFilter, handleSetApplyRecordFilter]);

  const handleClearFilter = useCallback(() => {
    setApplyOneRecordFilter(undefined);
    handleSetViewFilter();
  }, [handleSetViewFilter]);

  const values = useMemo((): ApplyRecordFilterValue => {
    return { handleClick, isViewShowFilter, handleClearFilter, applyOneRecordFilter, handleSetApplyRecordFilter };
  }, [handleClick, isViewShowFilter, handleClearFilter, applyOneRecordFilter, handleSetApplyRecordFilter]);

  return (
    <ApplyOneRecordFilterContext value={values}>
      {children}
    </ApplyOneRecordFilterContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApplyOneRecordFilterProvider = () => use(ApplyOneRecordFilterContext);

export default ApplyOneRecordFilterProvider;
