'use client';
import type { FC, PropsWithChildren } from 'react';
import type {
  ApplyRecordFilterValue,
  IApplyOneRecordFilter,
  IApplyViewFilter,
  PlayloadHandleClickObjFilter,
} from '@/types/fields/apply-record-filter';
import type { ViewFilterOperand } from '@/types/views';
import { isUndefined } from '@sniptt/guards';
import { createContext, use, useCallback, useMemo, useState } from 'react';
import { RECORD_SORT_DIRECTIONS } from '@/types/fields';
import { ApplyViewFilter } from '@/types/fields/apply-record-filter';
import { randomUUID } from '@/utils/clients/functions';
import { getRecordFilterOperands } from '@/utils/multiple-objects/get-record-filter-operands';

const ApplyOneRecordFilterContext = createContext<ApplyRecordFilterValue>({
  isViewShowFilter: () => false,
  handleClearFilter: () => {},
  handleClick: () => {},
  handleSetApplyRecordFilter: () => {},
  isSort: false,
  handleDefaultDirection: () => {},
});

export type ApplyOneRecordFilterProviderProps = PropsWithChildren & {
  onSaveFilter?: (applyOneRecordFilter?: IApplyOneRecordFilter) => void;
  isSort?: boolean;
  initApplyOneRecordFilter?: IApplyOneRecordFilter;
  initViewFilter?: IApplyViewFilter;
  isNoReset?: boolean;
};

const ApplyOneRecordFilterProvider: FC<ApplyOneRecordFilterProviderProps> = ({
  children,
  onSaveFilter,
  isSort,
  initApplyOneRecordFilter,
  initViewFilter,
  isNoReset,
}) => {
  const [applyOneRecordFilter, setApplyOneRecordFilter] = useState<
    IApplyOneRecordFilter | undefined
  >(initApplyOneRecordFilter);
  const [viewFilter, setViewFilter] = useState<IApplyViewFilter>(
    initViewFilter ?? ApplyViewFilter.FILTER_INPUT,
  );

  const isViewShowFilter = useCallback(
    (view: IApplyViewFilter) => {
      return viewFilter === view;
    },
    [viewFilter],
  );

  const handleSetApplyRecordFilter = useCallback(
    (obj: Partial<IApplyOneRecordFilter>) => {
      setApplyOneRecordFilter({
        ...(applyOneRecordFilter ?? {}),
        ...obj,
      } as IApplyOneRecordFilter);
    },
    [applyOneRecordFilter],
  );

  const handleSetViewFilter = useCallback((shouldShowSubMenu?: boolean) => {
    const typeView: IApplyViewFilter = isUndefined(shouldShowSubMenu)
      ? ApplyViewFilter.FILTER_INPUT
      : shouldShowSubMenu
        ? ApplyViewFilter.FILTER_SUBMEMU
        : ApplyViewFilter.FILTER_END;
    setViewFilter(typeView);
  }, []);

  const handleDefaultDirection = useCallback(() => {
    if (!isSort) {
      return;
    }
    handleSetApplyRecordFilter({
      direction: RECORD_SORT_DIRECTIONS[0],
    });
  }, [handleSetApplyRecordFilter, isSort]);

  const handleClick = useCallback(
    ({
      e,
      field,
      subFieldName,
      shouldShowSubMenu,
    }: PlayloadHandleClickObjFilter) => {
      !isSort && handleSetViewFilter(shouldShowSubMenu);

      let operands: ViewFilterOperand[] = [];
      if (!shouldShowSubMenu) {
        operands
          = getRecordFilterOperands({
            filterType: field?.type as any,
            subFieldName,
          }) || [];
      }

      handleSetApplyRecordFilter({
        field,
        ...(!shouldShowSubMenu
          && !isSort && {
          subFieldName,
          operands,
          operand: operands?.[0],
        }),
        id: randomUUID(),
      });
      !isSort && e?.preventDefault();
    },
    [handleSetViewFilter, handleSetApplyRecordFilter, isSort],
  );

  const handleClearFilter = useCallback(() => {
    if (
      (isViewShowFilter('FILTER_END') && applyOneRecordFilter?.value)
      || (isSort && applyOneRecordFilter?.field)
    ) {
      onSaveFilter?.(applyOneRecordFilter);
    }
    if (!isNoReset) {
      setApplyOneRecordFilter(undefined);
      handleSetViewFilter();
    }
  }, [
    handleSetViewFilter,
    isViewShowFilter,
    onSaveFilter,
    applyOneRecordFilter,
    isSort,
    isNoReset,
  ]);

  const values = useMemo((): ApplyRecordFilterValue => {
    return {
      handleClick,
      isViewShowFilter,
      handleClearFilter,
      applyOneRecordFilter,
      handleSetApplyRecordFilter,
      isSort: !!isSort,
      handleDefaultDirection,
    };
  }, [
    handleClick,
    isViewShowFilter,
    handleClearFilter,
    applyOneRecordFilter,
    handleSetApplyRecordFilter,
    isSort,
    handleDefaultDirection,
  ]);

  return (
    <ApplyOneRecordFilterContext value={values}>
      {children}
    </ApplyOneRecordFilterContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApplyOneRecordFilterProvider = () =>
  use(ApplyOneRecordFilterContext);

export default ApplyOneRecordFilterProvider;
