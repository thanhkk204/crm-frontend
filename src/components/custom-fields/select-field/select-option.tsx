'use client';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import { CommandItem } from '@/components/shadcn-ui/command';
import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';
import { memo, useCallback, useMemo } from 'react';

export type SelectOptionProps<T extends boolean = false> = {
  option: IOptionSelect;
  isMulti?: boolean;
  values?: IGetValueSelect<T>['values'];
  onChangeSelected?: (values: IGetValueSelect<T>['values']) => void;
  disabledKeys?: IGetValueSelect<false>['values'][];
  classNameCommandItem?: (values: IGetValueSelect<T>['values']) => string;
};

const SelectOption = <T extends boolean = false>({
  option,
  isMulti,
  values,
  onChangeSelected,
  disabledKeys,
  classNameCommandItem,
}: SelectOptionProps<T>) => {
  const isDisabled = disabledKeys?.includes(option?.value);
  const isActive = isMulti
    ? ((values as IGetValueSelect<true>['values']) || [])?.includes(
        option?.value,
      )
    : values === option.value;

  const classNameItem = useMemo(
    () => classNameCommandItem?.(option?.value as any),
    [classNameCommandItem, option?.value],
  );

  const changeValue = useCallback(
    (option: IOptionSelect, isActive: boolean) => {
      let newValues: IGetValueSelect<T>['values'];
      if (isMulti) {
        const currentValues = Array.isArray(values) ? values : [];
        const updatedValues = isActive
          ? currentValues.filter(item => item !== option.value)
          : [...currentValues, option.value];
        newValues = updatedValues as IGetValueSelect<T>['values'];
      } else {
        newValues = (
          isActive ? '' : option.value
        ) as IGetValueSelect<T>['values'];
      }
      onChangeSelected?.(newValues);
    },
    [onChangeSelected, isMulti, values],
  );

  return (
    <CommandItem
      disabled={isDisabled}
      onSelect={() => changeValue(option, isActive)}
      data-selected={isActive}
      value={option?.value?.toString()}
      className={classNameItem}
    >
      <span
        title={option.label}
        className={cn('whitespace-nowrap truncate w-[calc(100%_-_16px)]')}
      >
        {option.label}
      </span>
      <Check
        className={cn('ml-auto', isActive ? 'opacity-100' : 'opacity-0')}
      />
    </CommandItem>
  );
};

export default memo(SelectOption);
