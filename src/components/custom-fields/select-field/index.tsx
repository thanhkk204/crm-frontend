'use client';
import type { ReactNode } from 'react';
import type { SelectMenuListProps } from './select-menu-list';
import type { ButtonProps } from '@/components/shadcn-ui/button';
import type {
  FieldWapperOmit,
  IFormDefault,
  IGetValueSelect,
  IOptionSelect,
} from '@/types/fields';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/shadcn-ui/button';
import {
  Popover,
  PopoverContent,

  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { useSelectValues } from '@/hooks/client/use-select-values';
import { cn } from '@/utils/cn';
import WapperField from '../wapper-field';
import RenderValueOption from './render-value-option';
import SelectMenuList from './select-menu-list';

export type SelectFieldProps<T extends boolean = false> = {
  placeholder?: string;
  options: IOptionSelect[];
  isMulti?: T;
  selected?: IGetValueSelect<T>['values'];
  classNameContent?: string;
  hiddenArrow?: boolean;
  buttonProps?: ButtonProps;
  renderValue?: (
    item?: T extends false ? IOptionSelect : IOptionSelect[]
  ) => ReactNode;
  disabled?: boolean;
} & FieldWapperOmit & IFormDefault<any> & Omit<
  SelectMenuListProps<T>,
  | 'valueSearch'
  | 'setOpen'
  | 'values'
  | 'isMulti'
  | 'filterOptions'
  | 'setSearch'
  | 'isActiveValue'
  | 'setFieldValue'
>;

export const SelectField = <T extends boolean = false>({
  label,
  labelProps,
  msgError,
  required,
  name,
  placeholder,
  options,
  formik,
  isMulti,
  placeholderInput,
  hiddenInput,
  selected,
  hiddenClearable,
  onChangeSelected,
  classNameContent,
  handleFilter,
  handleScrollPagination,
  disabledKeys,
  hiddenArrow,
  buttonProps,
  renderValue,
  disabled,
  classNameCommandItem,
  classWapper,
  renderItem,
}: SelectFieldProps<T>) => {
  const {
    isActiveValue,
    open,
    originValue,
    values,
    search,
    filterOptions,
    handleChangeValue,
    handleOpenChange,
    setOpen,
    setSearch,
  } = useSelectValues<T>({
    options,
    handleFilter,
    isMulti,
    name,
    selected,
    valuesForm: formik?.values,
  });

  return (
    <WapperField
      label={label}
      labelProps={labelProps}
      msgError={msgError}
      required={required}
      name={name}
      formik={formik}
      classWapper={classWapper}
    >
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild disabled={disabled}>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            {...buttonProps}
            className={cn(
              'w-full justify-between shadow-sm font-normal',
              buttonProps?.className,
            )}
          >
            <RenderValueOption
              isActiveValue={isActiveValue}
              isMulti={isMulti}
              originValue={originValue}
              placeholder={placeholder}
              renderValue={renderValue as any}
            />
            {!hiddenArrow && <ChevronDown className="opacity-50" />}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className={cn(
            'min-w-[200px] p-0',
            // isActiveValue ? 'h-[255px]' : 'h-[215px]',
            classNameContent,
          )}
          style={{ width: 'var(--radix-popover-trigger-width)' }}
          align="start"
          onWheel={e => e.stopPropagation()}
        >
          <SelectMenuList
            placeholderInput={placeholderInput}
            isMulti={isMulti}
            name={name}
            onChangeSelected={onChangeSelected}
            setFieldValue={formik?.setFieldValue}
            valueSearch={search}
            hiddenInput={hiddenInput}
            isActiveValue={isActiveValue}
            hiddenClearable={hiddenClearable}
            filterOptions={filterOptions}
            handleFilter={handleChangeValue}
            handleScrollPagination={handleScrollPagination}
            setOpen={setOpen}
            values={values as any}
            disabledKeys={disabledKeys}
            setSearch={setSearch}
            classNameCommandItem={classNameCommandItem}
            renderItem={renderItem}
          />
        </PopoverContent>
      </Popover>
    </WapperField>
  );
};
