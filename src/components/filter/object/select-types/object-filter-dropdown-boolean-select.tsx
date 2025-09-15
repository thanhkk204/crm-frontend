import { BooleanDisplay } from '@/components/settings/fields/display/boolean-display';
import HoverItem from '@/components/ui/hover-item';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { capitalize } from '@/utils/capitalize';
import { IconCheck } from '@tabler/icons-react';

const ObjectFilterDropdownBooleanSelect = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  const newValue = applyOneRecordFilter?.value;
  return (
    <div className="flex flex-col gap-1">
      {[true, false]?.map((item) => {
        const value = item?.valueOf().toString();
        return (
          <HoverItem
            className="p-1 rounded flex items-center justify-between gap-1"
            key={`boolen-${item}`}
            onClick={() => {
              handleSetApplyRecordFilter({
                value,
                displayValue: capitalize(value),
              });
            }}
          >
            <BooleanDisplay value={item} />
            {newValue === value && <IconCheck size={16} />}
          </HoverItem>
        );
      })}
    </div>
  );
};

export default ObjectFilterDropdownBooleanSelect;
