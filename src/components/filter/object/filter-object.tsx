'use client';

import type { ApplyFilterPayload } from '@/contexts/apply-record-filter-provider';
import type { ObjectMetadataItem } from '@/types/graphql';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import ApplyOneRecordFilterProvider from '@/contexts/apply-one-record-filter-provider';
import ApplyRecordFilterProvider from '@/contexts/apply-record-filter-provider';
import { IconChevronDown, IconList } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import MultipleFiltersDropdownContent from '../multiple-filters-dropdown-content';
import ObjectFilterViews from './object-filter-views';

const FilterObject = ({ objectMetadataItem, totalCount }: { objectMetadataItem: ObjectMetadataItem; totalCount?: number }) => {
  const [applyRecordFilter, setApplyRecordFilter] = useState<ApplyFilterPayload>();
  const newFields = useMemo(() => objectMetadataItem?.fields?.filter(field => !field?.isSystem && !field?.relationDefinition), [objectMetadataItem]);

  return (
    <ApplyRecordFilterProvider
      applyRecordFilter={applyRecordFilter}
      setApplyRecordFilter={setApplyRecordFilter}
    >
      <div className="bg-white rounded-tl-xl rounded-tr-xl border border-b-0">
        <div className="flex items-center justify-between gap-5 h-10 px-1">
          <FilterDropdownButton>
            <IconList size={16} />
            All
            <div className="flex items-center gap-1 text-b3b3b3">
              ·
              {' '}
              {totalCount ?? 0}
              <IconChevronDown size={16} />
            </div>
          </FilterDropdownButton>

          <div className="flex items-center gap-1">
            <ApplyOneRecordFilterProvider>
              <MultipleFiltersDropdownContent fields={newFields}>Filter</MultipleFiltersDropdownContent>
            </ApplyOneRecordFilterProvider>
            <MultipleFiltersDropdownContent fields={newFields}>Sort</MultipleFiltersDropdownContent>
            <FilterDropdownButton>Options</FilterDropdownButton>
          </div>
        </div>

        <ObjectFilterViews />
      </div>
    </ApplyRecordFilterProvider>

  );
};

export default FilterObject;
