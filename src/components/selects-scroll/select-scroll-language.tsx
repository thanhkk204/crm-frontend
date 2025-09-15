'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { locales } from '@/configs/locales';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollLanguage = <T extends boolean>({
  name = 'language',
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  const options = useMemo(() => {
    return locales?.map((language): IOptionSelect => {
      return {
        label: language?.title,
        value: language?.locale,
        originValue: language,
      };
    });
  }, []);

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
