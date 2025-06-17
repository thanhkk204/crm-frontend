'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import { IconChevronDown, IconList } from '@tabler/icons-react';
import { useMemo } from 'react';
import MultipleFiltersDropdownContent from '../multiple-filters-dropdown-content';

const FilterObject = ({ objectMetadataItem }: { objectMetadataItem: ObjectMetadataItem }) => {
  const newFields = useMemo(() => objectMetadataItem?.fields?.filter(field => !field?.isSystem && !field?.relationDefinition), [objectMetadataItem]);

  return (
    <div className="py-2 bg-white rounded-tl-xl rounded-tr-xl border border-b-0 px-2">
      <div className="flex items-center justify-between gap-5">
        <FilterDropdownButton>
          <IconList size={16} />
          All
          <div className="flex items-center gap-1 text-b3b3b3">
            · 15
            <IconChevronDown size={16} />
          </div>
        </FilterDropdownButton>

        <div className="flex items-center gap-1">
          <MultipleFiltersDropdownContent fields={newFields}>Filter</MultipleFiltersDropdownContent>
          <MultipleFiltersDropdownContent fields={newFields}>Sort</MultipleFiltersDropdownContent>
          <FilterDropdownButton>Options</FilterDropdownButton>
        </div>
      </div>

    </div>
  );
};

export default FilterObject;
