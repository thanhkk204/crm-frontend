'use client';
import type { ApplyOneRecordFilterProviderProps } from '@/contexts/apply-one-record-filter-provider';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { Dispatch, FC, SetStateAction } from 'react';
import type { MultipleFiltersDropdownContentProps } from './multiple-filters-dropdown-content';
import ApplyOneRecordFilterProvider from '@/contexts/apply-one-record-filter-provider';
import MultipleFiltersDropdownContent from './multiple-filters-dropdown-content';

type FilterApplyRecordDropdownProps = {
  setApplyRecordFilter?: Dispatch<SetStateAction<IApplyOneRecordFilter[]>>;
} & Pick<
  MultipleFiltersDropdownContentProps,
  'fields' | 'children' | 'buttonProps'
>
& Pick<
  ApplyOneRecordFilterProviderProps,
    'initApplyOneRecordFilter' | 'initViewFilter' | 'isSort' | 'isNoReset'
>;

const FilterApplyRecordDropdown: FC<FilterApplyRecordDropdownProps> = ({
  fields,
  setApplyRecordFilter,
  children,
  isSort,
  initApplyOneRecordFilter,
  initViewFilter,
  buttonProps,
  isNoReset,
}) => {
  return (
    <ApplyOneRecordFilterProvider
      onSaveFilter={(applyOneRecordFilter) => {
        if (applyOneRecordFilter) {
          setApplyRecordFilter?.((prev) => {
            const newPrev = [...prev];
            let index = -1;
            if (isSort) {
              index = newPrev?.findIndex(
                item =>
                  item?.field?.name === applyOneRecordFilter?.field?.name,
              );
            } else {
              index = newPrev?.findIndex(
                item => item?.id === applyOneRecordFilter?.id,
              );
            }

            if (index !== -1) {
              newPrev[index] = applyOneRecordFilter;
            } else {
              newPrev.push(applyOneRecordFilter);
            }

            return newPrev;
          });
        }
      }}
      isSort={isSort}
      initApplyOneRecordFilter={initApplyOneRecordFilter}
      initViewFilter={initViewFilter}
      isNoReset={isNoReset}
    >
      <MultipleFiltersDropdownContent fields={fields} buttonProps={buttonProps}>
        {children}
      </MultipleFiltersDropdownContent>
    </ApplyOneRecordFilterProvider>
  );
};

export default FilterApplyRecordDropdown;
