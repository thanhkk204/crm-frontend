import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { FC } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { IconPlus, IconX } from '@tabler/icons-react';

type ObjectFilterViewsProps = {
  applyRecordFilter?: IApplyOneRecordFilter[];
};

const ObjectFilterViews: FC<ObjectFilterViewsProps> = ({ applyRecordFilter }) => {
  return (
    <>
      {(applyRecordFilter ?? [])?.length > 0 && (
        <div className="border-t pl-2 p-1 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 flex-wrap">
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
              return (
                <Badge
                  key={key}
                  className="h-[26px] text-[#1961ed] !rounded bg-[#f5f9fd] border-[#edf2fe] flex items-center gap-1 w-fit cursor-pointer px-2"
                  variant="outline"
                >
                  <IconMapping icon={field?.icon as any} size={14} />
                  <div className="flex items-center gap-1">
                    <span className="text-sm">
                      {field?.label}
                      {' '}
                      {newSubFieldName ? `/ ${newSubFieldName}` : undefined}
                      :
                    </span>
                    <span>{item?.displayValue}</span>
                  </div>
                  <HoverItem className="p-[2px] rounded flex items-center justify-center hover:bg-[#e2ecfd] !text-current"><IconX size={14} /></HoverItem>
                </Badge>
              );
            })}

            <FilterDropdownButton className="!rounded h-[26px]">
              <IconPlus size={16} />
              Add filter
            </FilterDropdownButton>
          </div>

          <div className="flex items-center justify-end gap-1">
            <FilterDropdownButton className="!rounded h-[26px] text-sm">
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
