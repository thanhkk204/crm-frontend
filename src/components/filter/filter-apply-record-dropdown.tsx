'use client';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { Dispatch, FC, SetStateAction } from 'react';
import type { MultipleFiltersDropdownContentProps } from './multiple-filters-dropdown-content';
import ApplyOneRecordFilterProvider from '@/contexts/apply-one-record-filter-provider';
import MultipleFiltersDropdownContent from './multiple-filters-dropdown-content';

type FilterApplyRecordDropdownProps = {
  setApplyRecordFilter?: Dispatch<SetStateAction<IApplyOneRecordFilter[]>>;
  isSort?: boolean;
} & Pick<MultipleFiltersDropdownContentProps, 'fields' | 'children'>;

const FilterApplyRecordDropdown: FC<FilterApplyRecordDropdownProps> = ({ fields, setApplyRecordFilter, children, isSort }) => {
  return (
    <ApplyOneRecordFilterProvider
      onSaveFilter={(applyOneRecordFilter) => {
        if (applyOneRecordFilter) {
          setApplyRecordFilter?.(prev => ([...prev, applyOneRecordFilter]));
        }
      }}
      isSort={isSort}
    >
      <MultipleFiltersDropdownContent
        fields={fields}
      >
        {children}
      </MultipleFiltersDropdownContent>
    </ApplyOneRecordFilterProvider>
  );
};

export default FilterApplyRecordDropdown;
