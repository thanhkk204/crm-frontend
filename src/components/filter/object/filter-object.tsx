'use client';

import type { View } from '@/generated/graphql';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectFilterViewsProps } from './object-filter-views';
// Import Button
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import {
  FilterBackButtonHeader,
  FilterDropdownButton,
  FilterDropdownMenuItem,
} from '@/components/ui/filter-dropdown';
import IconMapping from '@/components/ui/icon-mapping';
import ObjectOptionsDropdownViewProvider from '@/contexts/object-options-dropdown-view-provider';
import { useViews } from '@/contexts/views-provider';
import { useAvailableFieldMetadataItemsForSort } from '@/hooks/fields/use-available-field-metadata-items-for-sort';
import { useFilterableFieldMetadataItems } from '@/hooks/workspace/use-filterable-field-metadata-items';
import { IconChevronDown, IconPlus } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import FilterApplyRecordDropdown from '../filter-apply-record-dropdown';
import FilterOptionsDropDown from '../filter-options-dropdown';
import CreateViewForm from './create-view-form';
import EditViewForm from './edit-view-form';
import ObjectFilterViews from './object-filter-views';
import ViewOptions from './view-options';

const FilterObject = ({
  objectMetadataItem,
  totalCount,
  applyRecordFilter,
  setApplyRecordFilter,
}: {
  objectMetadataItem: ObjectMetadataItem;
  totalCount?: number;
} & ObjectFilterViewsProps) => {
  const { filterableFieldMetadataItems } = useFilterableFieldMetadataItems(
    objectMetadataItem?.id ?? '',
  );
  const sortableFieldMetadataItems = useAvailableFieldMetadataItemsForSort(
    objectMetadataItem?.id ?? '',
  );
  const [showCreateView, setShowCreateView] = useState(false);
  const [editingView, setEditingView] = useState<View | null>(null);
  const [selectedView, setSelectedView] = useState<View | null>(null);
  const { refetch, views } = useViews();

  const filteredViews = useMemo(() => {
    if (!objectMetadataItem?.id) {
      return [];
    }
    return views.filter(
      view => view.objectMetadataId === objectMetadataItem.id,
    );
  }, [views, objectMetadataItem]);

  const handleSelectView = (view: View | null) => {
    setSelectedView(view);
  };

  const handleEdit = (view: View) => {
    setEditingView(view);
    setShowCreateView(false);
  };

  const handleCreate = () => {
    setShowCreateView(true);
    setEditingView(null);
  };

  const handleBack = () => {
    setShowCreateView(false);
    setEditingView(null);
  };

  return (
    <div className="bg-white rounded-tl-xl rounded-tr-xl border border-b-0">
      <div className="flex items-center justify-between gap-5 h-10 px-1">
        <DropdownMenu
          onOpenChange={(open) => {
            if (!open) {
              handleBack();
            }
          }}
        >
          <DropdownMenuTrigger asChild>
            <FilterDropdownButton className="text-sm flex items-center justify-between gap-1">
              <IconMapping size={16} icon={selectedView?.icon as any} />
              <span>{selectedView?.name ?? 'All'}</span>
              <div className="flex items-center gap-1 text-b3b3b3">
                ·
                {' '}
                {totalCount ?? 0}
                <IconChevronDown size={16} />
              </div>
            </FilterDropdownButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-52 p-0">
            {editingView
              ? (
                  <EditViewForm
                    view={editingView}
                    refetch={refetch}
                    onCancel={handleBack}
                  />
                )
              : showCreateView
                ? (
                    <>
                      <DropdownMenuLabel className="p-1 border-b">
                        <FilterBackButtonHeader
                          onBack={handleBack}
                          label="Create view"
                        />
                      </DropdownMenuLabel>

                      <div className="p-1">
                        <CreateViewForm
                          objectMetadataItem={objectMetadataItem}
                          refetch={refetch}
                          onBack={handleBack}
                        />
                      </div>
                    </>
                  )
                : (
                    <DropdownMenuGroup className="p-1">
                      <DropdownMenuItem
                        className="flex items-center justify-between gap-2"
                        onClick={() => handleSelectView(null)}
                      >
                        <FilterDropdownMenuItem
                          icon="IconList"
                          label="All"
                          className="[&>*]:text-666666"
                        />
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup className="space-y-1">
                        {filteredViews.map(view => (
                          <DropdownMenuItem
                            key={view.id}
                            className="flex items-center justify-between gap-2"
                            onClick={() => handleSelectView(view)}
                          >
                            <FilterDropdownMenuItem
                              icon={view?.icon as any}
                              label={view.name ?? ''}
                              className="[&>*]:text-666666"
                              endContent={(
                                <ViewOptions
                                  refetch={refetch}
                                  view={view}
                                  onEdit={() => handleEdit(view)}
                                />
                              )}
                            />
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuGroup>

                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="flex items-center gap-2"
                        onSelect={e => e.preventDefault()}
                        onClick={handleCreate}
                      >
                        <IconPlus size={16} />
                        Add view
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  )}
          </DropdownMenuContent>
        </DropdownMenu>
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

          <ObjectOptionsDropdownViewProvider
            objectMetadataItem={objectMetadataItem}
          >
            <FilterOptionsDropDown />
          </ObjectOptionsDropdownViewProvider>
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
