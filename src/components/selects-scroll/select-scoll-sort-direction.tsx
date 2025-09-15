import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { RECORD_SORT_DIRECTIONS } from '@/types/fields';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollSortDirection = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  const newOptions = useMemo(() => {
    return RECORD_SORT_DIRECTIONS?.map((sortDirection): IOptionSelect => {
      return {
        label: sortDirection === 'asc' ? `Ascending` : `Descending`,
        value: sortDirection,
        originValue: sortDirection,
      };
    });
  }, []);

  return (
    <SelectField
      options={newOptions}
      name={name}
      placeholder={placeholder}
      label={label}
      hiddenInput
      hiddenClearable
      {...props}
    />
  );
};

export default SelectScrollSortDirection;
