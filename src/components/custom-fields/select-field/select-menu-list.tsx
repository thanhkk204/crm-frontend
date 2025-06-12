/* eslint-disable react/no-array-index-key */
'use client';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import type { FormikHelpers } from 'formik';
import type { Dispatch, SetStateAction } from 'react';
import type { SelectOptionProps } from './select-option';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/shadcn-ui/command';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';
import { useCallback } from 'react';
import SelectInputSearch from './select-input-search';
import SelectOption from './select-option';

export type SelectMenuListProps<T extends boolean = false> = {
  hiddenInput?: boolean;
  placeholderInput?: string;
  isActiveValue?: boolean;
  hiddenClearable?: boolean;
  handleFilter?: (value: string) => void;
  valueSearch?: string;
  filterOptions: IOptionSelect[];
  setFieldValue?: FormikHelpers<any>['setFieldValue'];
  name?: string;
  handleScrollPagination?: () => void;
  setOpen?: Dispatch<SetStateAction<boolean>>;
  setSearch?: Dispatch<SetStateAction<string>>;
} & Pick<
  SelectOptionProps<T>,
  | 'classNameCommandItem'
  | 'disabledKeys'
  | 'values'
  | 'onChangeSelected'
  | 'isMulti'
>;

const SelectMenuList = <T extends boolean = false>({
  hiddenInput,
  placeholderInput,
  handleFilter,
  hiddenClearable,
  isActiveValue,
  valueSearch,
  filterOptions,
  setFieldValue,
  name,
  onChangeSelected,
  isMulti,
  handleScrollPagination,
  values,
  setOpen,
  disabledKeys,
  setSearch,
  classNameCommandItem,
}: SelectMenuListProps<T>) => {
  const t = useTranslations();

  const handleChangeValue = useCallback(
    (value: string) => {
      handleFilter?.(value);
    },
    [handleFilter],
  );

  const setFieldValueForm = useCallback(
    (newValues: any) => {
      if (!name) {
        return;
      }
      setFieldValue?.(name, newValues);
    },
    [setFieldValue, name],
  );

  const changeValue = useCallback(
    (newValues: any) => {
      if (!isMulti) {
        setOpen?.(false);
      }
      setSearch?.('');
      setFieldValueForm(newValues);
      onChangeSelected?.(newValues);
    },
    [setFieldValueForm, isMulti, onChangeSelected, setOpen, setSearch],
  );

  const clearValue = useCallback(() => {
    const newValue = (isMulti ? [] : '') as IGetValueSelect<T>['values'];
    setFieldValueForm(newValue);
    onChangeSelected?.(newValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMulti, setFieldValueForm, name, onChangeSelected]);

  return (
    <Command shouldFilter={false} className="[&>:last-child]:!bg-transparent">
      {!hiddenInput && (
        <SelectInputSearch
          placeholder={t(placeholderInput ?? 'partial.search' as any)}
          value={valueSearch}
          onValueChange={handleChangeValue}
        />
      )}
      <CommandList>
        <CommandEmpty className="flex items-center justify-center py-3">
          {t('partial.no_data' as any)}
        </CommandEmpty>
        <ScrollArea
          className={cn(
            'px-2 py-1.5',
            filterOptions?.length > 0 ? 'block' : 'hidden',
            !hiddenInput ? '[&>div]:max-h-[170px]' : '[&>div]:max-h-[200px]',
          )}
          onScrollEnd={handleScrollPagination}
        >
          {filterOptions?.map((option, index) => {
            return (
              <SelectOption
                key={index}
                option={option}
                isMulti={isMulti}
                values={values}
                onChangeSelected={changeValue}
                disabledKeys={disabledKeys}
                classNameCommandItem={classNameCommandItem as any}
              />
            );
          })}
        </ScrollArea>
        {/* <Virtualized
          classNameWapper={cn(
            "px-2 py-1.5",
            filterOptions?.length > 0 ? "block" : "hidden"
          )}
          heightContainer={170}
          itemSize={32}
          count={filterOptions?.length}
          onScroll={handleScrollPagination}
        >
          {({ index }) => {
            const option = filterOptions?.[index];
            return (
              <SelectOption
                option={option}
                isMulti={isMulti}
                values={values}
                onChangeSelected={changeValue}
                disabledKeys={disabledKeys}
                classNameCommandItem={classNameCommandItem as any}
              />
            );
          }}
        </Virtualized> */}
        {isActiveValue && !hiddenClearable && (
          <>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                className="text-center justify-center cursor-pointer"
                value="clear_selection"
                onSelect={clearValue}
              >
                {t('partial.clear_selection' as any)}
              </CommandItem>
            </CommandGroup>
          </>
        )}
      </CommandList>
      <CommandSeparator />
    </Command>
  );
};

export default SelectMenuList;
