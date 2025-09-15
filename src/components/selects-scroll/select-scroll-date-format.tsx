'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { formatInTimeZone } from 'date-fns-tz';
import { useMemo } from 'react';
import { DateFormat } from '@/types/localization';
import { detectDateFormat } from '@/utils/date/detect-date-format';
import { detectTimeZone } from '@/utils/date/detect-timezone';
import { SelectField } from '../custom-fields/select-field';

type SelectScrollDateFormatProps<T extends boolean> = {
  timeZone?: string;
} & SelectScrollBaseProps<T>;

export const SelectScrollDateFormat = <T extends boolean>({
  timeZone = '',
  name = 'dateFormat',
  label = 'Date format',
  placeholder = 'date format',
  ...props
}: SelectScrollDateFormatProps<T>) => {
  const systemTimeZone = detectTimeZone();

  const usedTimeZone = timeZone === 'system' ? systemTimeZone : timeZone;

  const systemDateFormat = DateFormat[detectDateFormat()];

  const systemDateFormatLabel = formatInTimeZone(
    Date.now(),
    usedTimeZone,
    systemDateFormat,
  );

  const options = useMemo(() => {
    return [
      {
        label: `System settings - ${systemDateFormatLabel}`,
        value: DateFormat.SYSTEM,
      },
      {
        label: `${formatInTimeZone(
          Date.now(),
          usedTimeZone,
          DateFormat.MONTH_FIRST,
        )}`,
        value: DateFormat.MONTH_FIRST,
      },
      {
        label: `${formatInTimeZone(
          Date.now(),
          usedTimeZone,
          DateFormat.DAY_FIRST,
        )}`,
        value: DateFormat.DAY_FIRST,
      },
      {
        label: `${formatInTimeZone(
          Date.now(),
          usedTimeZone,
          DateFormat.YEAR_FIRST,
        )}`,
        value: DateFormat.YEAR_FIRST,
      },
    ];
  }, [usedTimeZone, systemDateFormatLabel]);

  return (
    <SelectField
      name={name}
      label={label}
      placeholder={placeholder}
      options={options}
      {...props}
    />
  );
};
