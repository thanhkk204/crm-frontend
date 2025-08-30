'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { AVAILABLE_TIMEZONE_OPTIONS } from '@/configs/options/available-timezone-options';
import { findAvailableTimeZoneOption } from '@/configs/options/find-available-timezone-option';
import { detectTimeZone } from '@/utils/date/detect-timezone';
import { isDefined } from '@/utils/isDefined';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollTimezone = <T extends boolean>({
  name = 'timeZone',
  label = 'Time zone',
  placeholder = 'time zone',
  ...props
}: SelectScrollBaseProps<T>) => {
  const systemTimeZone = detectTimeZone();

  const systemTimeZoneOption = findAvailableTimeZoneOption(systemTimeZone);

  const options = useMemo(() => {
    return [
      {
        label: isDefined(systemTimeZoneOption)
          ? `System settings`.concat(` - ${systemTimeZoneOption.label}`)
          : `System settings`,
        value: 'system',
      },
      ...AVAILABLE_TIMEZONE_OPTIONS,
    ];
  }, [systemTimeZoneOption]);

  return (
    <SelectField
      classNameContent="w-80"
      options={options}
      label={label}
      name={name}
      placeholder={placeholder}
      {...props}
    />
  );
};
