'use client';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import type { FilterButtonProps } from '../ui/filter-dropdown';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import { useCallback } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '../ui/filter-dropdown';
import ObjectFilterDropdownFilterSelect from './object/object-filter-dropdown-filter-select';
import ObjectFilterDropdownFilterSelectCompositeFieldSubMenu from './object/object-filter-dropdown-filter-select-composite-field-submenu';
import ObjectFilterOperandSelectAndInput from './object/object-filter-operand-select-and-input';

export type MultipleFiltersDropdownContentProps = {
  fields?: FieldMetadataItem[];
  buttonProps?: FilterButtonProps;
} & PropsWithChildren;

const MultipleFiltersDropdownContent: FC<
  MultipleFiltersDropdownContentProps
> = ({ fields, children, buttonProps }) => {
  const {
    handleClick,
    isViewShowFilter,
    handleClearFilter,
    applyOneRecordFilter,
    isSort,
    handleSetApplyRecordFilter,
    handleDefaultDirection,
  } = useApplyOneRecordFilterProvider();
  const { isOpen, onOpenChange } = useDisclosure();

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        handleDefaultDirection();
      }
      onOpenChange(open);
    },
    [onOpenChange, handleDefaultDirection],
  );

  const handleAnimationEnd = useCallback(() => {
    if (!isOpen) {
      handleClearFilter();
    }
  }, [isOpen, handleClearFilter]);

  return (
    <DropdownMenu open={isOpen} onOpenChange={handleOpenChange} modal={false}>
      <DropdownMenuTrigger asChild>
        <FilterDropdownButton
          {...buttonProps}
          className={cn(isOpen && 'bg-accent', buttonProps?.className)}
        >
          {children}
        </FilterDropdownButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onAnimationEnd={handleAnimationEnd}
        align="end"
        className="min-w-52 p-0"
        onCloseAutoFocus={e => e.preventDefault()}
      >
        {isViewShowFilter('FILTER_INPUT') && (
          <ObjectFilterDropdownFilterSelect
            fields={fields}
            handleClick={handleClick}
            isSort={isSort}
            direction={applyOneRecordFilter?.direction}
            onChangeSelectedDirection={(selected) => {
              handleSetApplyRecordFilter({ direction: selected as any });
            }}
          />
        )}

        {isViewShowFilter('FILTER_SUBMEMU') && (
          <ObjectFilterDropdownFilterSelectCompositeFieldSubMenu
            handleClearFilter={handleClearFilter}
            handleClick={handleClick}
            field={applyOneRecordFilter?.field}
          />
        )}

        {isViewShowFilter('FILTER_END') && (
          <ObjectFilterOperandSelectAndInput />
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MultipleFiltersDropdownContent;
