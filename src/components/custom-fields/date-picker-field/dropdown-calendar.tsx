import type { IOptionSelect } from '@/types/fields';
import type { Dropdown as DropDownDayPicker } from 'react-day-picker';
import React, { useMemo } from 'react';
import { SelectField } from '../select-field';

const DropdownCalendar = ({
  value,
  onChange,
  children,
}: React.ComponentProps<typeof DropDownDayPicker>) => {
  const options = useMemo(
    () =>
      // eslint-disable-next-line react/no-children-map
      React.Children.map(children, (child: any): IOptionSelect => {
        const obj = child?.props as { value: number; children: string };
        return { label: obj.children, value: obj?.value };
      }),
    [children],
  );
  const handleChange = (value: any) => {
    const changeEvent = {
      target: { value },
    } as React.ChangeEvent<HTMLSelectElement>;
    onChange?.(changeEvent);
  };
  return (
    <SelectField
      options={options}
      selected={value}
      onChangeSelected={handleChange}
    />
  );
};

export default DropdownCalendar;
