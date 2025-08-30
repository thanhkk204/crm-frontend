import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import HoverItem from '@/components/ui/hover-item';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { checkboxValueSelected } from '@/utils/clients/control-form-selected';
import { cn } from '@/utils/cn';
import { getActorSourceMultiSelectOptions } from '@/utils/multiple-objects/get-actor-source-multi-select-options';
import { parseJson } from '@/utils/parse-json';

const ObjectFilterDropdownSourceSelect = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  const selections = parseJson<string[]>(applyOneRecordFilter?.value) || [];
  const sourceTypes = getActorSourceMultiSelectOptions(selections);
  return (
    <div className="flex flex-col gap-1">
      {sourceTypes?.map((source) => {
        const Icon = source?.AvatarIcon;
        return (
          <HoverItem
            key={source?.id}
            className="rounded p-1 cursor-pointer flex items-center gap-2"
            onClick={() => {
              const newSelections = checkboxValueSelected(
                selections,
                source?.id,
              );
              handleSetApplyRecordFilter({
                value: JSON.stringify(newSelections),
                displayValue: newSelections?.join(', '),
              });
            }}
          >
            <CheckboxField
              checked={source?.isSelected}
              className="w-4 h-4 [&>svg]:w-3 [&>svg]:h-3"
            />
            <div className="select-none flex items-center gap-1">
              {Icon && (
                <Icon
                  size={15}
                  className={cn(
                    'text-white rounded',
                    source?.isIconInverted ? 'bg-666666' : 'bg-inherit',
                  )}
                />
              )}
              <span className="text-sm text-666666">{source?.name}</span>
            </div>
          </HoverItem>
        );
      })}
    </div>
  );
};

export default ObjectFilterDropdownSourceSelect;
