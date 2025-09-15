import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { Dispatch, FC, SetStateAction } from 'react';
import {
  FilterDropdownButton,
  FilterViewButton,
} from '@/components/ui/filter-dropdown';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { IconPlus } from '@tabler/icons-react';
import { Fragment, useCallback } from 'react';
import FilterApplyRecordDropdown from '../filter-apply-record-dropdown';

export type ObjectFilterViewsProps = {
  applyRecordFilter?: IApplyOneRecordFilter[];
  setApplyRecordFilter?: Dispatch<SetStateAction<IApplyOneRecordFilter[]>>;
};

const ObjectFilterViews: FC<ObjectFilterViewsProps> = ({
  applyRecordFilter,
  setApplyRecordFilter,
}) => {
  const handleResetAll = useCallback(() => {
    setApplyRecordFilter?.([]);
  }, [setApplyRecordFilter]);

  const handleRemoveApplyFilter = useCallback(
    (id?: string) => {
      setApplyRecordFilter?.(prev => prev?.filter(item => item?.id !== id));
    },
    [setApplyRecordFilter],
  );

  const handleSortFiler = useCallback(
    (id: string) => {
      setApplyRecordFilter?.((prev) => {
        const newPrev = [...prev];
        const currentIndex = newPrev?.findIndex(item => item?.id === id);
        if (currentIndex !== -1) {
          const currentFilter = newPrev[currentIndex];
          currentFilter
          && (newPrev[currentIndex] = {
            ...(currentFilter || {}),
            direction: currentFilter?.direction === 'asc' ? 'desc' : 'asc',
          });
        }
        return newPrev;
      });
    },
    [setApplyRecordFilter],
  );

  return (
    <>
      {(applyRecordFilter ?? [])?.length > 0 && (
        <div className="border-t pl-2 p-1 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 flex-wrap overflow-x-auto">
            {applyRecordFilter?.map((item, index) => {
              const field = item?.field;
              const key = `filter-${index}-${field?.id}`;
              const subFieldName = item?.subFieldName;
              const isDirection = !!item?.direction;
              const newSubFieldName
                = subFieldName && field
                  ? getCompositeSubFieldLabel(
                      field?.type as any,
                      subFieldName as any,
                    )
                  : '';
              const Comp = isDirection ? Fragment : FilterApplyRecordDropdown;

              return (
                <Comp
                  key={key}
                  {...(!isDirection && {
                    initViewFilter: 'FILTER_END',
                    initApplyOneRecordFilter: item,
                    setApplyRecordFilter,
                    buttonProps: {
                      className: 'px-0',
                    },
                    isSort: isDirection,
                    isNoReset: true,
                  })}
                >
                  <FilterViewButton
                    label={field?.label}
                    icon={field?.icon}
                    subFieldName={newSubFieldName}
                    displayValue={item?.displayValue}
                    direction={item?.direction}
                    onClose={() => handleRemoveApplyFilter(item?.id)}
                    onClick={() =>
                      isDirection && handleSortFiler(item?.id ?? '')}
                  />
                </Comp>
              );
            })}

            <FilterDropdownButton className="!rounded h-[26px]">
              <IconPlus size={16} />
              Add filter
            </FilterDropdownButton>
          </div>

          <div className="flex items-center justify-end gap-1">
            <FilterDropdownButton
              className="!rounded h-[26px] text-sm"
              onClick={handleResetAll}
            >
              Reset
            </FilterDropdownButton>

            <FilterDropdownButton
              className="!rounded h-[26px] !text-[#1961ed] hover:bg-[#f5f9fd] border-[#edf2fe] text-sm"
              variant="outline"
            >
              Save as new view
            </FilterDropdownButton>
          </div>
        </div>
      )}
    </>
  );
};

export default ObjectFilterViews;
