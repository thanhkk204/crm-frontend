'use client';
import type { FC } from 'react';
import type { DatePickerFieldProps } from '.';
import { getYear } from 'date-fns';
import { DatePickerField } from '.';
import DropdownCalendar from './dropdown-calendar';
import SelectTimeCalendar from './select-time-calendar';

type DatePickerV2FieldProps = {
  toYear?: number;
  hiddenTime?: boolean;
} & Omit<DatePickerFieldProps, 'mode' | 'selectedForm' | 'selectedTo'>;

const DatePickerV2Field: FC<DatePickerV2FieldProps> = ({
  toYear,
  selected,
  onSelect,
  hiddenTime,
  ...props
}) => {
  return (
    <>
      <DatePickerField
        formatStr={`dd.MM.yyyy${!hiddenTime ? ' HH:mm a' : ''}`.trim()}
        calendarProps={{
          captionLayout: 'dropdown',
          toYear: toYear ?? getYear(new Date()),
          fromYear: 1970,
          components: {
            Dropdown: DropdownCalendar,
          },
          classNames: {
            caption_label: 'hidden',
            caption_dropdowns:
              'flex items-center justify-center gap-2 w-full [&>*]:w-full [&>div:first-child]:hidden',
          },
        }}
        selected={selected}
        mode="single"
        defaultMonth={selected}
        classContent="pb-2"
        onSelect={onSelect}
        {...props}
        contentFooter={(
          <>
            {!hiddenTime && (
              <SelectTimeCalendar
                isDate
                stepInMinutes={5}
                classWapper="px-2"
                selected={selected}
                onChangeDate={(date) => {
                  onSelect?.(date);
                }}
              />
            )}
          </>
        )}
      />
    </>
  );
};

export default DatePickerV2Field;
