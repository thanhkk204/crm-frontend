/* eslint-disable style/indent */
'use client';
import type { ReactNode } from 'react';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import { Check } from 'lucide-react';
import { memo, useCallback, useMemo } from 'react';
import { CommandItem } from '@/components/shadcn-ui/command';
import { cn } from '@/utils/cn';

export type SelectOptionProps<T extends boolean = false> = {
  option: IOptionSelect;
  isMulti?: boolean;
  values?: IGetValueSelect<T>['values'];
  onChangeSelected?: (
    values: IGetValueSelect<T>['values'],
    originValue?: IOptionSelect | IOptionSelect[],
  ) => void;
  disabledKeys?: IGetValueSelect<false>['values'][];
  classNameCommandItem?: (values: IGetValueSelect<T>['values']) => string;
  renderItem?: (option: IOptionSelect) => ReactNode;
};

const SelectOption = <T extends boolean = false>({
  option,
  isMulti,
  values,
  onChangeSelected,
  disabledKeys,
  classNameCommandItem,
  renderItem,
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
        newValues = option.value as IGetValueSelect<T>['values'];
      }
      onChangeSelected?.(newValues, option);
    },
    [onChangeSelected, isMulti, values],
  );

  return (
    <CommandItem
      disabled={isDisabled}
      onSelect={() => changeValue(option, isActive)}
      data-selected={isActive}
      value={option?.value?.toString()}
      className={cn('w-full', classNameItem)}
    >
      <div
        title={option.label}
        className={cn('whitespace-nowrap truncate w-[calc(100%_-_16px)]')}
      >
        {renderItem ? renderItem(option) : option.label}
      </div>
      <Check
        className={cn('ml-auto', isActive ? 'opacity-100' : 'opacity-0')}
      />
    </CommandItem>
  );
};

export default memo(SelectOption);
