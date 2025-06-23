import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { Dispatch, FC, SetStateAction } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { IconPlus, IconX } from '@tabler/icons-react';
import { useCallback } from 'react';

export type ObjectFilterViewsProps = {
  applyRecordFilter?: IApplyOneRecordFilter[];
  setApplyRecordFilter?: Dispatch<SetStateAction<IApplyOneRecordFilter[]>>;
};

const ObjectFilterViews: FC<ObjectFilterViewsProps> = ({ applyRecordFilter, setApplyRecordFilter }) => {
  const handleResetAll = useCallback(() => {
    setApplyRecordFilter?.([]);
  }, [setApplyRecordFilter]);

  const handleRemoveApplyFilter = useCallback((id?: string) => {
    setApplyRecordFilter?.(prev => prev?.filter(item => item?.id !== id));
  }, [setApplyRecordFilter]);

  const handleSortFiler = useCallback((id: string) => {
    setApplyRecordFilter?.((prev) => {
      const newPrev = [...prev];
      const currentIndex = newPrev?.findIndex(item => item?.id === id);
      if (currentIndex !== -1) {
        const currentFilter = newPrev[currentIndex];
        currentFilter && (newPrev[currentIndex] = {
          ...(currentFilter || {}),
          direction: currentFilter?.direction === 'asc' ? 'desc' : 'asc',
        });
      }
      return newPrev;
    });
  }, [setApplyRecordFilter]);

  return (
    <>
      {(applyRecordFilter ?? [])?.length > 0 && (
        <div className="border-t pl-2 p-1 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 flex-wrap overflow-x-auto">
            {applyRecordFilter?.map((item, index) => {
              const field = item?.field;
              const key = `filter-${index}-${field?.id}`;
              const subFieldName = item?.subFieldName;
              const newSubFieldName = subFieldName && field
                ? getCompositeSubFieldLabel(
                    field?.type as any,
                    subFieldName as any,
                  )
                : '';
              const isDirection = !!item?.direction;

              return (
                <Badge
                  key={key}
                  className="h-[26px] text-[#1961ed] !rounded bg-[#f5f9fd] border-[#edf2fe] flex items-center gap-1 w-fit cursor-pointer px-2 select-none"
                  variant="outline"
                  onClick={() => handleSortFiler(item?.id ?? '')}
                >
                  <IconMapping
                    icon={isDirection
                      ? item?.direction === 'asc' ? 'IconArrowUp' : 'IconArrowDown'
                      : field?.icon as any}
                    size={14}
                  />

                  <div className="flex items-center gap-1">
                    <span className="text-sm">
                      {field?.label}
                      {' '}
                      {newSubFieldName ? `/ ${newSubFieldName}` : undefined}
                      {!isDirection && ':'}
                    </span>
                    {!isDirection && <span>{item?.displayValue}</span>}
                  </div>
                  <HoverItem
                    className="p-[2px] rounded flex items-center justify-center hover:bg-[#e2ecfd] !text-current"
                    onClick={() => handleRemoveApplyFilter(item?.id)}
                  >
                    <IconX size={14} />
                  </HoverItem>
                </Badge>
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

            <FilterDropdownButton className="!rounded h-[26px] !text-[#1961ed] hover:bg-[#f5f9fd] border-[#edf2fe] text-sm" variant="outline">
              Save as new view
            </FilterDropdownButton>
          </div>
        </div>
      )}
    </>

  );
};

export default ObjectFilterViews;
