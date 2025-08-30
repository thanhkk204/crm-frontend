import type { SelectScrollBaseProps } from '@/types/default';
import { NUMBER_DATA_MODEL_SELECT_OPTIONS } from '@/constants/number-data-model-select-options';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithIcon from '../custom-fields/select-field/render-with-icon';

const SelectScrollDataModelNumber = <T extends boolean>({
  name = 'settings.type',
  placeholder = 'Select',
  ...props
}: SelectScrollBaseProps<T>) => {
  const OPTIONS = useMemo(() => {
    return NUMBER_DATA_MODEL_SELECT_OPTIONS.map(option => ({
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
      renderValue={RenderWithIcon as any}
      renderItem={RenderWithIcon}
      {...props}
    />
  );
};

export default SelectScrollDataModelNumber;
