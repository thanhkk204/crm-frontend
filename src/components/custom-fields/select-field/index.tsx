'use client';
import type { ButtonProps } from '@/components/shadcn-ui/button';
import type {
  FieldWapperOmit,
  IFormDefault,
  IGetValueSelect,
  IOptionSelect,
} from '@/types/fields';
import type { ReactNode } from 'react';
import type { SelectMenuListProps } from './select-menu-list';
import { Button } from '@/components/shadcn-ui/button';
import { useSelectValues } from '@/hooks/client/use-select-values';
import { cn } from '@/utils/cn';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
    item?: T extends false ? IOptionSelect : IOptionSelect[],
  ) => ReactNode;
  disabled?: boolean;
} & FieldWapperOmit &
IFormDefault<any> &
Omit<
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const {
    isActiveValue,
    originValue,
    values,
    search,
    filterOptions,
    handleChangeValue,
    setSearch,
  } = useSelectValues<T>({
    options,
    handleFilter,
    isMulti,
    name,
    selected,
    valuesForm: formik?.values,
  });

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen
        && triggerRef.current
        && dropdownRef.current
        && !triggerRef.current.contains(event.target as Node)
        && !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearch('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
    return undefined;
  }, [isOpen, setSearch]);

  const handleToggleOpen = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setSearch('');
    }
  };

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
      <div className="relative">
        <Button
          ref={triggerRef}
          variant="outline"
          role="combobox"
          aria-expanded={isOpen}
          disabled={disabled}
          onClick={(e) => {
            e.preventDefault();
            handleToggleOpen();
          }}
          {...buttonProps}
          className={cn(
            'w-full justify-between shadow-sm font-normal h-10',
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

        {isOpen && (
          <div
            ref={dropdownRef}
            className={cn(
              'absolute top-full left-0 right-0 z-[9999] mt-1',
              'rounded-md border bg-popover shadow-md outline-none p-0',
              'min-w-[200px]',
              classNameContent,
            )}
            style={{
              width: triggerRef.current?.offsetWidth || 'auto',
            }}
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
              setOpen={setIsOpen}
              values={values as any}
              disabledKeys={disabledKeys}
              setSearch={setSearch}
              classNameCommandItem={classNameCommandItem}
              renderItem={renderItem}
            />
          </div>
        )}
      </div>
    </WapperField>
  );
};
