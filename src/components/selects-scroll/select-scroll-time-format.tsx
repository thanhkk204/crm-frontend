'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { TimeFormat } from '@/types/localization';
import { detectTimeFormat } from '@/utils/date/detect-time-format';
import { detectTimeZone } from '@/utils/date/detect-timezone';
import { formatInTimeZone } from 'date-fns-tz';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

type SelectScrollTimeFormatProps<T extends boolean> = {
  timeZone?: string;
} & SelectScrollBaseProps<T>;

export const SelectScrollTimeFormat = <T extends boolean>({
  timeZone = '',
  name = 'timeFormat',
  label = 'Time format',
  placeholder = 'time format',
  ...props
}: SelectScrollTimeFormatProps<T>) => {
  const systemTimeZone = detectTimeZone();

  const usedTimeZone = timeZone === 'system' ? systemTimeZone : timeZone;

  const systemTimeFormat = TimeFormat[detectTimeFormat()];

  const systemTimeFormatLabel = formatInTimeZone(
    Date.now(),
    usedTimeZone,
    systemTimeFormat,
  );

  const hour24Label = formatInTimeZone(
    Date.now(),
    usedTimeZone,
    TimeFormat.HOUR_24,
  );

  const hour12Label = formatInTimeZone(
    Date.now(),
    usedTimeZone,
    TimeFormat.HOUR_12,
  );

  const options = useMemo(() => {
    return [
      {
        label: `System Settings - ${systemTimeFormatLabel}`,
        value: TimeFormat.SYSTEM,
      },
      {
        label: `24h (${hour24Label})`,
        value: TimeFormat.HOUR_24,
      },
      {
        label: `12h (${hour12Label})`,
        value: TimeFormat.HOUR_12,
      },
    ];
  }, [systemTimeFormatLabel, hour24Label, hour12Label]);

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
