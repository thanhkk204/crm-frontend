'use client';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import { useCallback } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '../ui/filter-dropdown';
import ObjectFilterDropdownFilterSelect from './object/object-filter-dropdown-filter-select';
import ObjectFilterDropdownFilterSelectCompositeFieldSubMenu from './object/object-filter-dropdown-filter-select-composite-field-submenu';
import ObjectFilterOperandSelectAndInput from './object/object-filter-operand-select-and-input';

type MultipleFiltersDropdownContentProps = {
  fields?: FieldMetadataItem[];
  onSaveFilter?: (applyOneRecordFilter?: IApplyOneRecordFilter) => void;
} & PropsWithChildren;

const MultipleFiltersDropdownContent: FC<MultipleFiltersDropdownContentProps> = ({ fields, children, onSaveFilter }) => {
  const { handleClick, isViewShowFilter, handleClearFilter, applyOneRecordFilter } = useApplyOneRecordFilterProvider();
  const { isOpen, onOpenChange } = useDisclosure();

  const handleAnimationEnd = useCallback(() => {
    if (!isOpen) {
      onSaveFilter?.(applyOneRecordFilter);
      handleClearFilter();
    }
  }, [isOpen, handleClearFilter, applyOneRecordFilter, onSaveFilter]);

  return (
    <DropdownMenu open={isOpen} onOpenChange={onOpenChange} modal={false}>
      <DropdownMenuTrigger asChild>
        <FilterDropdownButton className={cn(isOpen && 'bg-accent')}>{children}</FilterDropdownButton>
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
          />
        )}

        {isViewShowFilter('FILTER_SUBMEMU') && (
          <ObjectFilterDropdownFilterSelectCompositeFieldSubMenu
            handleClearFilter={handleClearFilter}
            handleClick={handleClick}
            field={applyOneRecordFilter?.field}
          />
        )}

        {isViewShowFilter('FILTER_END') && <ObjectFilterOperandSelectAndInput />}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MultipleFiltersDropdownContent;
