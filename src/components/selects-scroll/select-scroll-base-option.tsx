'use client';
import type { IOptionSelect } from '@/types/fields';
import type { SelectFieldProps } from '../custom-fields/select-field';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

export type SelectScrollStatusDefaultProps<T extends boolean> = {
  options?: (string | number)[];
} & Omit<SelectFieldProps<T>, 'options'>;

const SelectScrollBaseOption = <T extends boolean>({
  options,
  ...props
}: SelectScrollStatusDefaultProps<T>) => {
  const t = useTranslations();
  const locale = useLocale();
  const newOptions = useMemo(() => {
    return (options ?? [])?.map((item, index): IOptionSelect => {
      return {
        label: t(item as any),
        value: index,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, t, options]);

  return <SelectField options={newOptions} {...props} />;
};

export default SelectScrollBaseOption;
