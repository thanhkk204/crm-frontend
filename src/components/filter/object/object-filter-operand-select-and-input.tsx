import type { FilterableFieldType, IOptionSelect } from '@/types/fields';
import type { FC } from 'react';
import type { ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps } from './object-filter-dropdown-filter-select-composite-field-submenu';
import { SelectField } from '@/components/custom-fields/select-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { DropdownMenuLabel } from '@/components/shadcn-ui/dropdown-menu';
import { isDefined } from '@/utils/isDefined';
import { getOperandLabel } from '@/utils/multiple-objects/get-operand-label';
import { getRecordFilterOperands } from '@/utils/multiple-objects/get-record-filter-operands';
import { useMemo } from 'react';

type ObjectFilterOperandSelectAndInputProps = {
  nameSub?: string;
} & Pick<ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps, 'currentField'>;

const ObjectFilterOperandSelectAndInput: FC<ObjectFilterOperandSelectAndInputProps> = ({ currentField, nameSub }) => {
  const operandsForFilterType = useMemo(() => {
    return isDefined(currentField)
      ? getRecordFilterOperands({
          filterType: currentField.type as FilterableFieldType,
          subFieldName: nameSub,
        })
      : [];
  }, [currentField, nameSub]);

  const options = useMemo(() => operandsForFilterType?.map((filterOperand): IOptionSelect => {
    return {
      label: getOperandLabel(filterOperand),
      value: filterOperand,
    };
  }), [operandsForFilterType]);

  return (
    <>
      <DropdownMenuLabel className="p-1 border-b">
        <SelectField
          hiddenInput
          hiddenClearable
          options={options}
          selected={operandsForFilterType?.[0]}
          buttonProps={{
            className: 'border-0 shadow-none h-7',
          }}
        />
      </DropdownMenuLabel>
      <div className="p-1">
        <InputDebouncedField
          placeholder={currentField?.label ?? ''}
          className="border-0 shadow-none h-8 px-2"
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
        />
      </div>
    </>
  );
};

export default ObjectFilterOperandSelectAndInput;
