import type { SelectScrollBaseProps } from '@/types/default';
import { useMemo } from 'react';
import { TEXT_DATA_MODEL_SELECT_OPTIONS } from '@/constants/text-data-model-select-options';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollDataModelText = <T extends boolean>({
  name = 'settings.displayedMaxRows',
  placeholder = 'Select',
  ...props
}: SelectScrollBaseProps<T>) => {
  const OPTIONS = useMemo(() => {
    return TEXT_DATA_MODEL_SELECT_OPTIONS.map(option => ({
      ...option,
      label: option.label,
    }));
  }, []);

  return (
    <SelectField
      classWapper="w-[150px]"
      options={OPTIONS}
      name={name}
      placeholder={placeholder}
      hiddenInput
      hiddenClearable
      {...props}
    />
  );
};

export default SelectScrollDataModelText;
