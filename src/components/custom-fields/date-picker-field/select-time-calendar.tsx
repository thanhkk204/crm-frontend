'use client';
import type { FC } from 'react';
import type { SelectFieldProps } from '../select-field';
import type { IOptionSelect } from '@/types/fields';
import { formatDate, setHours, setMinutes } from 'date-fns';
import { useTranslations } from 'next-intl';
import { useCallback, useMemo } from 'react';
import { SelectField } from '../select-field';

type SelectTimeCalendarProps = {
  stepInMinutes?: number;
  selected?: Date;
  valueTime?: string;
  onChangeDate?: (date?: Date, value?: string) => void;
  isDate?: boolean;
} & Omit<SelectFieldProps, 'options' | 'selected'>;

const SelectTimeCalendar: FC<SelectTimeCalendarProps> = ({
  stepInMinutes = 10,
  selected,
  valueTime,
  onChangeDate,
  onChangeSelected,
  isDate,
  ...props
}) => {
  const t = useTranslations();
  const newValue = useMemo(() => {
    if (valueTime !== undefined && !isDate) {
      return valueTime;
    } else if (selected && isDate) {
      return formatDate(selected, 'HH:mm');
    }
    return '';
  }, [selected, valueTime, isDate]);

  const handleChange = useCallback(
    (values: any) => {
      if (isDate) {
        values = values || '00:00';
        const [hours, minutes] = values.split(':');
        let newDate: Date = selected ?? new Date();
        newDate = setHours(newDate, hours);
        newDate = setMinutes(newDate, minutes);
        onChangeDate?.(newDate, values);
      }
      onChangeSelected?.(values);
    },
    [onChangeDate, onChangeSelected, selected, isDate],
  );

  const options = useMemo(() => {
    const options: IOptionSelect[] = [];
    const totalMinutesInDay = 24 * 60;

    for (let i = 0; i < totalMinutesInDay; i += stepInMinutes) {
      const hour = Math.floor(i / 60)
        .toString()
        .padStart(2, '0');
      const minute = (i % 60).toString().padStart(2, '0');
      const value = `${hour}:${minute}`;
      options.push({ label: value, value });
    }

    return options;
  }, [stepInMinutes]);

  return (
    <SelectField
      options={options}
      selected={newValue}
      placeholder={t('form.select_time' as any)}
      onChangeSelected={handleChange}
      {...props}
    />
  );
};

export default SelectTimeCalendar;
