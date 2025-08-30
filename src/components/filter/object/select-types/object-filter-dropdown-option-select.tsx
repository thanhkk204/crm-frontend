import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { SelectDisplay } from '@/components/settings/fields/display/select-display';
import HoverItem from '@/components/ui/hover-item';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { checkboxValueSelected } from '@/utils/clients/control-form-selected';
import { parseJson } from '@/utils/parse-json';

const ObjectFilterDropdownOptionSelect = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  const selections = parseJson<string[]>(applyOneRecordFilter?.value) || [];
  const field = applyOneRecordFilter?.field;
  return (
    <div className="flex flex-col gap-1">
      {field?.options?.map((item) => {
        return (
          <HoverItem
            key={item?.id}
            className="rounded p-1 cursor-pointer flex items-center gap-2"
            onClick={() => {
              const newSelections = checkboxValueSelected(
                selections,
                item?.value,
              );
              handleSetApplyRecordFilter({
                value: JSON.stringify(newSelections),
                displayValue: newSelections?.join(', '),
              });
            }}
          >
            <CheckboxField
              className="w-4 h-4 [&>svg]:w-3 [&>svg]:h-3"
              checked={selections?.includes(item?.value)}
            />
            <div className="select-none flex items-center gap-1">
              <SelectDisplay color={item?.color} label={item?.label} />
            </div>
          </HoverItem>
        );
      })}
    </div>
  );
};

export default ObjectFilterDropdownOptionSelect;
