'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectFilterViewsProps } from './object-filter-views';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import { useAvailableFieldMetadataItemsForSort } from '@/hooks/fields/use-available-field-metadata-items-for-sort';
import { useFilterableFieldMetadataItems } from '@/hooks/workspace/use-filterable-field-metadata-items';
import { IconChevronDown, IconList } from '@tabler/icons-react';
import FilterApplyRecordDropdown from '../filter-apply-record-dropdown';
import ObjectFilterViews from './object-filter-views';

const FilterObject = ({ objectMetadataItem, totalCount, applyRecordFilter, setApplyRecordFilter }: { objectMetadataItem: ObjectMetadataItem; totalCount?: number } & ObjectFilterViewsProps) => {
  const { filterableFieldMetadataItems } = useFilterableFieldMetadataItems(objectMetadataItem?.id ?? '');
  const sortableFieldMetadataItems = useAvailableFieldMetadataItemsForSort(objectMetadataItem?.id ?? '');

  return (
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
          <FilterApplyRecordDropdown
            fields={filterableFieldMetadataItems}
            setApplyRecordFilter={setApplyRecordFilter}
          >
            Filter
          </FilterApplyRecordDropdown>

          <FilterApplyRecordDropdown
            fields={sortableFieldMetadataItems}
            setApplyRecordFilter={setApplyRecordFilter}
            isSort
          >
            Sort
          </FilterApplyRecordDropdown>

          <FilterDropdownButton>Options</FilterDropdownButton>
        </div>
      </div>

      <ObjectFilterViews
        applyRecordFilter={applyRecordFilter}
        setApplyRecordFilter={setApplyRecordFilter}
      />
    </div>

  );
};

export default FilterObject;
