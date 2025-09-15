import type { SelectScrollBaseProps } from '@/types/default';
import { useMemo } from 'react';
import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';
import { getDisplayFormatLabel } from '@/utils/date/get-display-format-label';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollDataModelDate = <T extends boolean>({
  name = 'settings.displayFormat',
  placeholder = 'Select',
  ...props
}: SelectScrollBaseProps<T>) => {
  const OPTIONS = useMemo(() => {
    return Object.keys(FieldDateDisplayFormat).map((key) => {
      return {
        label: getDisplayFormatLabel(key as FieldDateDisplayFormat),
        value: key as FieldDateDisplayFormat,
      };
    });
  }, []);
  return (
    <SelectField
      classWapper="w-[150px]"
      options={OPTIONS}
      name={name}
      placeholder={placeholder}
      hiddenInput
      {...props}
    />
  );
};

export default SelectScrollDataModelDate;
