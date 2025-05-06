'use client';
import type { SelectMenuListProps } from '@/components/custom-fields/select-field/select-menu-list';
import type { IOptionSelect } from '@/types/fields';
import { filterOptionSelect, getValues } from '@/utils/clients/control-form-selected';
import { get } from 'lodash-es';
import { useCallback, useMemo, useState } from 'react';

type TUseSelectValuesProps<T extends boolean = false> = {
  options: IOptionSelect[];
  valuesForm?: any;
  selected?: SelectMenuListProps<T>['values'];
} & Pick<SelectMenuListProps<T>, 'handleFilter' | 'isMulti' | 'name'>;

export const useSelectValues = <T extends boolean = false>({
  options,
  handleFilter,
  isMulti,
  valuesForm,
  selected,
  name,
}: TUseSelectValuesProps<T>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filterOptions = useMemo(
    () => filterOptionSelect(options, search),
    [options, search],
  );

  const newOptionMap = useMemo(
    () => new Map(filterOptions.map(opt => [opt.value, opt])),
    [filterOptions],
  );

  const newValue = useMemo(
    () => (valuesForm ? get(valuesForm, name ?? '') : selected),
    [selected, valuesForm, name],
  );

  const { values, originValue } = useMemo(
    () => getValues(newValue, newOptionMap, isMulti),
    [newValue, newOptionMap, isMulti],
  );

  const isActiveValue = useMemo(() => {
    if (isMulti) {
      return Array.isArray(values) && values.length > 0;
    }
    return !!values || values !== undefined;
  }, [isMulti, values]);

  const handleOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setSearch('');
    }
    setOpen(open);
  }, []);

  const handleChangeValue = useCallback(
    (value: string) => {
      setSearch(value);
      handleFilter?.(value);
    },
    [handleFilter],
  );

  return {
    values,
    originValue,
    isActiveValue,
    open,
    search,
    filterOptions,
    handleChangeValue,
    handleOpenChange,
    setOpen,
    setSearch,
  };
};
